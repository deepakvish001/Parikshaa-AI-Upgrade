Mess ke tokens `0` se `p - 1` tak numbered hain, `p` ek prime hai. Token `x` ko free mithai tab milti hai jab `a·x² + b·x + c` ko `p` se divide karne par remainder `0` bache.

**Har case me wo saare token numbers batao jinhe mithai milti hai.** `a`, `b`, `c` `0` ho sakte hain.

Function `freeTokens(a, b, c, p)` likho (Python aur C me: `free_tokens`). Jab `a`, `b`, `c` teeno `0` hon (har token jeetta hai) to wo sirf `-1` lautata hai. Warna jeetne wale tokens ki ginti, aur uske baad wo tokens badhte kram me.
