Ek bakery mein `n` counters hain. Har counter ek object hai, aur function `bill(...items)` us counter par order jodta hai jo `this` hai. Owner order buttons banata hai: button apna counter aur pehle se type ki hui kuch item prices yaad rakhta hai.

**`Function.prototype.myBind(counter, ...preset)` likho.** Ye ek naya function return karta hai. Naya function kuch arguments ke saath call ho, to wo original function ko `this` = `counter` ke saath chalata hai, pehle preset items aur phir naye, aur uska result deta hai.

- `myBind` ke waqt call nahi hoti.
- Button ko doosre counter par rakh kar us counter ke method ki tarah call karo, tab bhi wo apna counter rakhta hai.
- Button ko dobara bind kar sakte hain. Pehli binding ka counter rehta hai, aur naye preset items purano ke baad aate hain.
- Ek button kai baar use hota hai; ek use se uske preset items nahi badalne chahiye.
- Test ke dauraan `Function.prototype.bind` hata diya jaata hai. `call` aur `apply` chalte hain.
