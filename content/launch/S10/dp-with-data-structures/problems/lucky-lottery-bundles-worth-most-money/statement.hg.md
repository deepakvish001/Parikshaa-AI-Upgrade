Ek lottery counter par `n` tickets ek line me rakhe hain. Ticket `i` par number `x[i]` likha hai aur uski price `v[i]` hai.

Dukaandaar **bundles** banata hai. Bundle padosi tickets ka group hai. Wo **lucky** hai agar uske saare numbers ka XOR **kam se kam** `k` ho. Koi ticket do bundles me nahi ho sakta. Tickets har bundle se bahar bhi reh sakte hain.

Sirf lucky bundles bikte hain, apne tickets ki prices ke sum par.

**Dukaandaar ko zyada se zyada kitne paise mil sakte hain, ye batao.**

Function `bestSale(n, k, x, v)` likho (Python aur C me: `best_sale`) jo ye amount lautaye.
