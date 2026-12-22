window.SPMSeed = function(now, today){
 const names={"8A":["Alina Chavez","Cleo Daniels","Desmond Chavez","Nadia Brooks","Avery Ellis","Jordan Price"],"8B":["Maya Lewis","Eli Carter","Riley Woods","Tessa Ford"],"7th":["Amara Jones","Isaiah Reed","Morgan Blake","Dylan Grant"],"6th":["Harper Stone","Jules Parker","Peyton Green"],"5th":["Robin Gray","Kai Rivera","Sasha Bell"]};
 const colors=['#B21D83','#617AA7','#8B5597','#247E76','#BD789F'];
 const store={user:{name:'Demo Administrator'},today,active:[],rosters:names,classDetails:Object.keys(names).map((name,i)=>({name,teacher:'Teacher '+(i+1),email:'teacher'+(i+1)+'@demo.example',color:colors[i],buttonColor:'#287C76'})),staff:[{name:'Demo Administrator',email:'admin@demo.example',role:'Admin'},...Object.keys(names).map((n,i)=>({name:'Teacher '+(i+1),email:'teacher'+(i+1)+'@demo.example',role:'Teacher'}))],restrictions:[{group:'existing-group',name:'Nadia Brooks'},{group:'existing-group',name:'Maya Lewis'}],medical:[{name:'Jordan Price',unlimited:true,threshold:'',active:true}],settings:{limit:2,threshold:10,warning:'Warning',additional:true,schoolDestinations:['Office','Other Classroom','School Project','Other']}};

 const order=['5th','6th','7th','8A','8B'];store.classDetails.sort((a,b)=>order.indexOf(a.name)-order.indexOf(b.name));store.rosters=Object.fromEntries(order.map(n=>[n,store.rosters[n]]));
 const sampleVisits=[{name:'Alina Chavez',className:'8A',destination:'Bathroom',minutes:13,threshold:10,status:'Completed'},{name:'Cleo Daniels',className:'8A',destination:'Water',minutes:4,threshold:10,status:'Completed'},{name:'Maya Lewis',className:'8B',destination:'Office',minutes:18,threshold:10,status:'Completed'},{name:'Amara Jones',className:'7th',destination:'Bathroom',minutes:7,threshold:10,status:'Completed'}].map((v,i)=>({...v,date:today,started:now-(i+3)*3600000,returned:now-(i+3)*3600000+v.minutes*60000}));

return {store,visits:sampleVisits};
};
