**`Officer` class likho**, taaki kharcha ek officer se agle officer tak upar jaaye jab tak koi use approve na kar sake.

`Approver` interface diya hua hai. Usme ek method hai, `approve(amount)`: `amount` rupaye ka kharcha jo approve karta hai uska naam return karta hai, ya `nobody`.

`Officer(name, limit)` ek `Approver` hai. Shuru mein wo kaam par hai aur uske upar koi nahi hai. Uske methods:

- `setNext(next)` is officer ke upar doosra `Approver` rakhta hai. Doosri call pehli ko badal deti hai.
- `setAway(away)`: `true` matlab officer ab se chhutti par hai, `false` matlab kaam par wapas.
- `approve(amount)`: jo officer kaam par hai wo `limit` tak ka `amount` approve karta hai, use bhi shaamil karke, aur apna naam return karta hai. Baaki har haalat mein officer upar wale se poochhta hai aur wahi jawab return karta hai. Upar koi na ho to jawab `nobody` hai.
- `total()` un amounts ka jod deta hai jo is officer ne khud approve kiye. Ye `0` se shuru hota hai.

Upar wale officer ki limit chhoti bhi ho sakti hai, aur do officers ke upar ek hi ho sakta hai.

Tumhari class ke aas paas ke program ke paas apna ek `Approver` hai, `Board`: wo sirf wo amounts approve karta hai jo uske `step` se poore bante hain. Wo officer ke upar ho sakta hai. Isliye `Officer` upar wale par sirf `approve` call kare, uski class ya limit na pooche.

Python mein methods ke naam `set_next` aur `set_away` hain.
