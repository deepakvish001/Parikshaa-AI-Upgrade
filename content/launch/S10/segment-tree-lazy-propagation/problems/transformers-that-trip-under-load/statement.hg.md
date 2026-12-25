Ek feeder par `n` transformers ek line me hain. Transformer `i` zyada se zyada `cap[i]` load utha sakta hai. Sab load `0` ke saath chaalu hain. Phir `q` cheezein hoti hain:

- `1 l r x`: `l` se `r` tak har **chaalu** transformer par `x` units load judta hai. Jiska load ab capacity se **zyada** hai wo trip ho jaata hai. Trip hua transformer aur load nahi leta.
- `2 i c`: transformer `i` (chaalu ho ya trip) nikaal diya jaata hai, aur capacity `c` ka naya transformer load `0` ke saath lagta hai.

**Type 1 ke har event ke liye print karo ki uski wajah se kitne transformers trip hue.**

Function `tripCounts(n, cap, ops)` likho (Python aur C me: `trip_counts`) jo ye numbers kram se lautaye.
