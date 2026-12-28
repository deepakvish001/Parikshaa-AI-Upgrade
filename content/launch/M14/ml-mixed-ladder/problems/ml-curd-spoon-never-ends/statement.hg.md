Ek parivaar roz shaam ko purane dahi ke ek chammach se naya dahi jamata hai. Saalon se yahi chal raha hai. Har din dahi ka zinda hissa pichhle din ka `factor` guna ho jaata hai. Pehli subah wo theek 1 hai.

Hazaaron din baad ye maatra 300 se zyada digits ki ho sakti hai, ya point ke baad 300 se zyada zero ho sakte hain. Aam float ise nahi rakh sakta. Isliye ise do tukdon mein likho:

$$f_1 \cdot f_2 \cdot \ldots \cdot f_n = m \cdot 10^{e}, \quad 1 \le m < 10$$

**`curd_size(factors)` likho.** `factors` 1-D float array hai, har din ka ek factor. `m` ko float aur `e` ko poora number return karo, jo negative bhi ho sakta hai.

- Koi bhi factor 0 ho to kuch nahi bachta: `0.0` aur `0` return karo.
- Agar `m` 6 decimals tak round karne par `10.000000` ho, to `1.0` return karo aur `e` ko 1 badha do.

Input ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
