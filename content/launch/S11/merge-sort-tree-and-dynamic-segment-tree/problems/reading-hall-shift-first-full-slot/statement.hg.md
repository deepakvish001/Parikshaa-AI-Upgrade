Ek university library ka reading hall `n` time slots me se har ek ke liye ek number likhta hai: `change[i]` yaani slot `i` me aaye students minus gaye students.

Ek librarian ki shift slot `l` se shuru hoti hai. Wo apna counter `0` se shuru karti hai aur `change[l]` jodti hai, phir `change[l + 1]`, aur aise aage. Counter negative bhi ho sakta hai, kyunki jaane wale kuch students uski shift se pehle aaye the. Jis pehle slot par counter `c` ya zyada ho, wahan use extra staff bulana hai.

Events ek ek karke hote hain:

- `1 i v`: register theek kiya gaya, `change[i]` ab `v` hai.
- `2 l c`: slot `l` se ek shift shuru hoti hai. **Pehla slot `r ≥ l` batao jahan `change[l] + … + change[r] ≥ c` ho, ya `-1` agar aisa koi nahi.**

Function `firstFullSlot(n, change, events)` likho (Python aur C me: `first_full_slot`) jo type `2` events ke jawab order me lautaye.
