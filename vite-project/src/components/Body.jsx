import {useState} from "react";
import Counter from './Counter'
import Product from './Product'
function Body(){
   

    const[items,setItems] = useState([
        {id:1,name:"Milk", price:100},
         {id:2,name:"Cake", price:200},
          {id:3,name:"Coffee", price:300},
           {id:4,name:"Coldrink", price:400},
            {id:5,name:"Chai", price:500},
    ])

    return(
        <>
        <h1>I am the Blinkit Body</h1>
        {/* <Counter/> */}
        <div style={{display:"flex", gap:"50px"}}>
            {
                items.map((item)=><Product key={item.id} item = {item}></Product>)
            }
        </div>
        </>
    )
}
export default Body;
// import { useState } from "react";
// function Product({item}){
      
//   const [addToCart, setAddToCart] = useState(false);

//  return(
//     <>
//     <div>
//         <h1>Name : {item.name}</h1>
//         <h2>Price :  {item.price}</h2>
//         {
//             addToCart ? <button onClick={()=>setAddToCart(false)}>Remove</button>  : <button onClick={()=>setAddToCart(true)}>Add</button>
//         }
//     </div>
        
//     </>
// )





    
// }
// export default Product;