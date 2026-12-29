Updates ke saath, `l` se `r` ke beech `k`-ve, `2k`-ve, `3k`-ve, … connected meter ki readings jodo.

`n` meters ek line me hain, meter `i` reading `r[i]` dikhata hai. Shuru me saare connected. Number `k` fixed hai.

`q` events hain, kram se:
- `1 i 0`: meter `i` palta jaata hai: connected cut ho jaata hai, cut connected. Reading bani rehti hai.
- `2 i x`: meter `i` ki reading `x` ho jaati hai. Connected ya cut waisa hi.
- `3 l r`: meter `l` se meter `r` tak chalo, **sirf connected meters** gino, har walk me 1 se. Gine gaye `k`-ve, `2k`-ve, `3k`-ve meter ka audit, aur aise hi.

**Type 3 ke har event ke liye audit hue meters ki total reading print karo.** `k` se kam connected hon to `0`.

Function `inspectionTotals(k, reading, events)` likho (Python aur C me: `inspection_totals`) jo ye totals kram se lautaye.
