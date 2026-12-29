Har load addition ke liye nikaalo ki usse kitne transformers trip karte hain.

`n` transformers ek line me hain. Transformer `i` zyada se zyada `cap[i]` utha sakta hai. Sab load `0` ke saath chalu shuru hote hain. Phir `q` cheezein hoti hain:

- `1 l r x`: `l` se `r` ke har **chalu** transformer par `x` units judte hain. Jiska load ab capacity se **zyada** ho wo trip karta hai. Trip hua aur load nahi leta.
- `2 i c`: transformer `i` (chalu ya trip) ki jagah capacity `c`, load `0` wala naya lagta hai.

**Type 1 ke har event ke liye print karo ki usse kitne transformers trip hue.**

Function `tripCounts(n, cap, ops)` likho (Python aur C me: `trip_counts`) jo ye numbers kram se lautaye.
