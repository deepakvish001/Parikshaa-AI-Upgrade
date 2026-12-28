Ek photographer chhote products par `n` chamakte glass motiyon se light daalta hai. Moti ek band ring par hain, 0 se `n - 1` tak gine hue. Aakhri moti ke baad phir moti 0 aata hai. Har moti ke neeche usi number ka ek spot hai.

Moti $i$ ko $x_i$ badhaya jaata hai (negative number use ghatata hai). Tab spot $i$ apne moti aur uske theek pehle aur theek baad wale moti ki wajah se badalta hai:

$$\text{left}_i \cdot x_{i-1} + \text{mid}_i \cdot x_i + \text{right}_i \cdot x_{i+1} = f_i$$

Jagah ghoom kar judti hain: $x_{-1}$ matlab $x_{n-1}$, aur $x_n$ matlab $x_0$. Do moti hon to pehle wala aur baad wala **ek hi** moti hai; ek moti ho to dono wo khud hai. Tab aage ke numbers bas jud jaate hain.

Kuch glass light kam karta hai, isliye teeno numbers negative ho sakte hain. Har row mein

$$|\text{mid}_i| \ge |\text{left}_i| + |\text{right}_i| + 1$$

aur isliye hamesha theek ek jawab hota hai.

**`ring_levels(left, mid, right, F)` likho.** `left`, `mid` aur `right` `n` length ke 1-D integer arrays hain. `F` ek `n × k` integer array hai, jisme `k` photos mein se har ek ke liye chahiye wale badlaav $f$ ka ek column hai. `n × k` float array `X` return karo, har photo ka ek column. Inputs ko mat badalna.

`n` 40000 ho sakta hai: poori table memory mein nahi aati. Function ke aas paas ka program cases padhta hai aur result print karta hai.
