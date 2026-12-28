Ek laundry chhat par kapde sukhaati hai, isliye har subah `m` weather models se poochti hai ki baarish hogi ya nahi. Din $i$ ke liye model $j$ ek **score** $z_{ij}$ deta hai, koi bhi number. Uska matlab baarish ka ye chance hai:

$$p_{ij} = \frac{1}{1 + e^{-z_{ij}}}$$

Shaam ko sabko pata hota hai ki kya hua. Ek guess ki **price** us chance ke natural logarithm ka minus hai jo model ne **sach mein jo hua** use diya tha: baarish wale din $-\log(p_{ij})$ aur sookhe din $-\log(1 - p_{ij})$. Pakka aur sahi guess lagbhag muft hai, pakka aur galat guess bahut mehnga.

Baarish wale din sookhe dinon se zyada ya kam maayne rakhte hain, isliye baarish wala din weight `rain` se gina jaata hai aur sookha din weight `dry` se. Model $j$ ka result uski prices ka **weighted average** hai:

$$L_j = \frac{c_1 \cdot \text{price}_{1j} + \dots + c_n \cdot \text{price}_{nj}}{c_1 + \dots + c_n}$$

jahan $c_i$ din $i$ ka weight hai. Agar in sab weights ka sum 0 ho, to har model ka result 0 hai.

**`guess_prices(z, rained, rain, dry)` likho.** `z` ka shape `(n, m)` hai: har din ki ek row, har model ka ek column. `rained` ka shape `(n,)` hai aur usmein baarish wale din 1 aur sookhe din 0 hai. `rain` aur `dry` floats hain. Results return karo, shape `(m,)`. Scores 0 se bahut door ho sakte hain, phir bhi har result finite hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
