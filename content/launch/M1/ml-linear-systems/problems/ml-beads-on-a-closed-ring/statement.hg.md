`n` equations ka ring solve karo jisme har equation ek moti aur uske do padosiyon ki hai.

Moti band ring par 0 se `n - 1` tak numbered hain; aakhri ke baad moti 0 aata hai. Moti $i$ ko $x_i$ se ghumane par (negative matlab kam karna) spot $i$ itna badalta hai:

$$\text{left}_i \cdot x_{i-1} + \text{mid}_i \cdot x_i + \text{right}_i \cdot x_{i+1} = f_i$$

Jagah ghoom jaati hai: $x_{-1}$ matlab $x_{n-1}$ aur $x_n$ matlab $x_0$. Do moti hon to pehle wala aur baad wala **wahi** moti hai; ek moti ho to dono wahi khud. Tab coefficients bas jud jaate hain.

Teeno coefficients negative ho sakte hain. Har row me

$$|\text{mid}_i| \ge |\text{left}_i| + |\text{right}_i| + 1$$

isliye hamesha theek ek hi jawab hota hai.

**`ring_levels(left, mid, right, F)` likho.** `left`, `mid` aur `right` lambai `n` ke 1-D integer arrays hain. `F` `n × k` integer array hai jisme `k` photos me har ek ke chahiye badlav ka ek column $f$ hai.

**`n × k` float array `X` return karo**, har photo ka ek column. Inputs ko mat badalna.

`n` 40000 ho sakta hai: poori table memory me nahi aayegi. Aas paas ka program cases padhta hai aur results print karta hai.
