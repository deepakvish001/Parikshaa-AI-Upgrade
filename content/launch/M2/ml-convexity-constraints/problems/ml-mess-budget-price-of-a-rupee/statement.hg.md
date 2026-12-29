Budget ko theek theek kharch karo, sabse chhoti weighted squared shikayat ke saath, aur ek aur rupaye ki keemat batao.

`n` items hain. Item $i$ ki wish $a_i$ kilo, daam $c_i$ rupees kilo aur weight $w_i$ hai. $x_i$ kilo kharidne par

$$M(x) = \sum_i w_i (x_i - a_i)^2$$

$\sum_i c_i x_i = B$ theek rakhne wale saare $x$ me **sabse chhote** $M$ wala dhundo. $x_i$ wish se zyada, ya 0 se kam bhi ho sakta hai (stock usi rate par wapas).

$V(B)$ ye sabse chhoti value ho to

$$\text{price} = \frac{dV}{dB}$$

Zyada paisa madad kare to ye 0 se kam hota hai.

**`split_budget(a, c, w, B)` likho.** `a`, `c`, `w` lambai `n` ke float arrays hain aur `B` float.

**Teen cheezein return karo: best `x` (lambai `n`), price, aur $V(B)$.**

25000 items ho sakte hain, to item guna item table memory me nahi aayegi. Jawab ka chhota formula hai; kaagaz par nikaalo. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
