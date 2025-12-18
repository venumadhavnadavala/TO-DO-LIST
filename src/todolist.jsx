import React ,{ useState } from 'react';


function Todolist(){

const [tasks ,setTasks] = useState(["Eat lunch" , "walk" , "sleep"]);
const [newTask, setnewTask]=useState("");

function handleInputchange(event){
    setnewTask(event.target.value);
 
}
function addnewTask(){
    if(newTask.trim() !==""){
     setTasks(t => [...t, newTask]);
  setnewTask("");
}
    }
  
function deleteTask(index){
   const updatedTasks = tasks.filter((__,i) => i!==index);
   setTasks(updatedTasks);
}
function moveup(index){
    if(index>0){
        const updatedTasks = [...tasks];
        [updatedTasks[index] ,updatedTasks[index-1]] = [updatedTasks[index-1],updatedTasks[index]];
        setTasks(updatedTasks);
    }
}
function movedown(index){
    if(index<tasks.length-1){
        const updatedTasks = [...tasks];
        [updatedTasks[index] ,updatedTasks[index+1]] = [updatedTasks[index+1],updatedTasks[index]];
        setTasks(updatedTasks);
    }

}

    
return(<div className = "to-do-list">
    <h1>To-Do-List</h1>
    <div>
        <input  type ="text" placeholder="Enter New Task" value={newTask} onChange={handleInputchange} />
        <button className = "add-button" onClick={addnewTask}> 
            add
            </button>
    </div>
        <ol>
            {tasks.map((task , index) =>
            <li>
                <span className = "text">{task}</span>
                <button className = "delete-button" onClick ={() => deleteTask(index)}>delete</button>
                <button className = "moveup-button" onClick ={() => moveup(index)}>Up</button>
                <button className = "movedown-button" onClick ={() => movedown(index)}>Down</button>
            </li>
            
            )}
        </ol>

</div>)
}

export default Todolist; 