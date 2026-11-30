Meera **Lift Master** khel rahi hai, ek phone game jo ek bahut bade tower me hota hai. Tower me floors `-1000` (sabse gehri parking level) se `1000` tak hain, aur floor `0` ground floor hai. Lift ki requests ek-ek karke aati hain, aur har request ek floor number hai.

Tower me do lifts hain. Lift A sirf **even** floors par rukti hai, aur lift B sirf **odd** floors par. Game ko control room ke liye ek list chahiye: **pehle lift A ki saari requests, phir lift B ki saari requests**, aur har hisse ke andar requests usi kram me rehni chahiye jisme wo aayin.

**Har even floor number uske kram me print karo, phir har odd floor number uske kram me.**

Function `evensFirst(a)` likho. Ise floor numbers ka array `a` milta hai aur ye jawab ke saath usi size ka ek **naya array** lautata hai; `a` ko badalna zaroori nahi. Aas-paas ka program tumhara lautaya array ek line me single spaces ke saath print karta hai.

Yaad rakho ki negative floors bhi odd ho sakte hain: `-5` odd hai aur `-4` even. `0` even hai. Agar koi even floor nahi hai, to odd floors akele print hote hain, aur ulta bhi.
