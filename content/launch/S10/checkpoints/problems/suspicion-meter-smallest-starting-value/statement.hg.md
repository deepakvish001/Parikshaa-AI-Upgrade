Wo sabse chhoti start value batao jisse bags ki range screen karne ke baad meter `g` ya zyada dikhaye.

- Meter sirf `0` se `H` tak dikhata hai. `n` bags; bag `i` ka score `d[i]`.
- Bag `i` screen karne par meter `v` se `v + d[i]`, par **siron par ruk jaata hai**: `0` se kam `0`, `H` se zyada `H`.

`q` operations kram se:

- `1 i v`: bag `i` ka score `v` ho jaata hai.
- `2 l r g`: bags `l, l+1, ..., r` kram me screen hote hain aur ant me value **kam se kam `g`** chahiye. **`0` se `H` tak sabse chhota start kya hai?** Na ho to `-1`. Scores nahi badalte.

Function `smallestStarts(n, H, d, ops)` likho (Python aur C me: `smallest_starts`) jo type 2 ke jawab lautaye.
