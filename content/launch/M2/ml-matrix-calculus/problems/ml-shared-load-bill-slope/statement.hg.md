Ek hostel mein `d` machines hain: pump, geyser, lift waghera. Ek din ke liye $x_i$ batata hai ki machine $i$ apne aam time se kitne ghante zyada chali (kam chali to negative). Us din ka extra bill ye hai

$$f(x) = \sum_{i}\sum_{j} A_{ij}\, x_i\, x_j + \sum_i b_i\, x_i$$

Yahan $A_{ij}$ us asar ka daam hai jo machine $i$ machine $j$ par daalti hai. Pump ka lift par asar aur lift ka pump par asar barabar hona zaroori nahi, isliye $A_{ij}$ aur $A_{ji}$ alag ho sakte hain. Number $b_i$ machine $i$ ke ek ghante ka seedha daam hai.

**`bill_and_slope(X, A, b)` likho.** `X` float array hai, shape `(n, d)`, har row mein ek din; `A` ki shape `(d, d)` hai aur `b` ki shape `(d,)`. Do arrays return karo:

- bills, shape `(n,)`: har din ki value $f(x)$;
- slopes, shape `(n, d)`: row $r$ aur column $k$ mein din $r$ par derivative $\partial f / \partial x_k$.

Inputs ko mat badalna. Din 20000 tak ho sakte hain, isliye `(n, n)` shape ka array memory mein nahi aayega. Function ke aas paas ka program cases padhta hai aur result print karta hai.
