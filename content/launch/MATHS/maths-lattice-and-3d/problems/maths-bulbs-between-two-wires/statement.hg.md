Har point `(x, y)` par, jahan `x` aur `y` integers hain, ek bulb holder hai. Columns `x = 0` se `x = n` ke upar do seedhe taar hain:

- taar 1 ki height `(a·x + b) / c` hai
- taar 2 ki height `(d·x + e) / f` hai

**`T` plans me se har ek ke liye jalte bulb gino**: har column me **dono taaron ke beech wale holders, taar wale bhi shaamil**.

- Taar ek doosre ko kaat sakte hain, parallel ho sakte hain ya ek doosre par ho sakte hain, aur koi bhi upar ho sakta hai.
- Heights negative bhi ho sakti hain, kyunki `y = 0` bas ek nishaan hai.

Function `countBulbs(n, a, b, c, d, e, f)` likho (Python aur C me: `count_bulbs`) jo ek plan ki ginti lautaye.
