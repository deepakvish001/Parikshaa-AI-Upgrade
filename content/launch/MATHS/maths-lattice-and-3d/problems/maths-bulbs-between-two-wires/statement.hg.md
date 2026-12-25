Ek railway station tyohaar ke liye sajaya ja raha hai. Platform ke peeche ki deewar ko grid samjho: har point `(x, y)` par, jahan `x` aur `y` integers hain, ek bulb holder hai. Columns `x = 0` se `x = n` ke upar do seedhe taar tane hain:

- taar 1 ki height `(a·x + b) / c` hai
- taar 2 ki height `(d·x + e) / f` hai

Taar ek doosre ko kaat sakte hain, parallel ho sakte hain ya ek doosre par ho sakte hain. Har column me **dono taaron ke beech ke har holder par bulb jalta hai, taar wale bhi shaamil**. Kaunsa taar upar hai isse fark nahi padta.

`T` sajaavat plans me se har ek ke liye **jalte bulb gino**. Heights negative bhi ho sakti hain, kyunki `y = 0` deewar par bas ek nishaan hai.

Function `countBulbs(n, a, b, c, d, e, f)` likho (Python aur C me: `count_bulbs`) jo ek plan ki ginti lautaye.
