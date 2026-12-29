Array `change[i]` me `n` numbers hain: slot `i` me aaye students minus gaye students. Events ek ek karke hote hain:

- `1 i v`: register theek kiya gaya, `change[i]` ab `v` hai.
- `2 l c`: slot `l` se ek shift shuru hoti hai. **Pehla slot `r ≥ l` batao jahan `change[l] + … + change[r] ≥ c` ho, ya `-1` agar aisa koi nahi.**

Shift ka counter slot `l` par `0` se shuru hota hai aur `change[l]` jodta hai, phir `change[l + 1]`, aur aise aage. Counter negative bhi ho sakta hai.

Function `firstFullSlot(n, change, events)` likho (Python aur C me: `first_full_slot`) jo type `2` events ke jawab order me lautaye.
