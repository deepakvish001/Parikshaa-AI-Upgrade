Ek bus stop par board hai jo batata hai ki har route par kitni buses khadi hain. Sab kuch ek **store** mein rehta hai, aur state sirf tab badalti hai jab action ek **reducer** se guzre: reducer ek function `(state, action)` hai jo agli state return karta hai aur purani ko kabhi nahi badalta.

**`combineReducers(reducers)` aur `createStore(reducer)` likho.**

`combineReducers` ko ek object `{ route: sliceReducer, ... }` milta hai aur wo ek reducer return karta hai. Uski state usi order mein wahi keys wala object hai. Har slice reducer ko sirf apni value milti hai (shuru mein `undefined`). Agar **koi bhi** slice nahi badli (`===`), to wo **wahi object** return karta hai jo use mila tha.

`createStore(reducer)` ek object deta hai jisme:
- `getState()`: abhi ki state.
- `dispatch(action)`: reducer se agli state nikaalta hai. Agar wo alag value hai (`!==`), to store use rakhta hai aur listeners ko subscribe ke order mein, bina arguments ke, call karta hai.
- `subscribe(listener)`: listener jodta hai aur use hataane wala function return karta hai. Wo function dobara call ho to kuch nahi hota.

Calls ke ek round ke dauraan jo listener hata diya gaya wo phir call **nahi** hota, aur jo isi round mein juda wo agle change ka intezaar karta hai.

Store bante hi wo ek baar `{ type: "@@init" }` bhejta hai, taaki slices apni shuruaati value rakhein. Slice reducers aur listeners pehle se likhe hue hain.
