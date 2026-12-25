Ek post office mein `n` clerks hain. Har clerk ek object `{ name, total, collect }` hai, aur sab **ek hi** function `collect` share karte hain.

**Function `collect(coins)` likho.** Wo `clerk.collect(coins)` ki tarah call hota hai. Wo array `coins` ka har number us clerk ke `total` mein jodta hai, aur bina parameter wala ek **report function** return karta hai.

Report function us clerk ki string `name total` return karta hai jiske liye wo bana tha, **report call hone ke waqt** wale total ke saath. Wahi clerk ki line aani chahiye jab wo akele `report()` ki tarah call ho, aur jab wo kisi doosre clerk ke object mein rakh kar wahan se call ho.

Function ke aas paas ka program likha hua hai.
