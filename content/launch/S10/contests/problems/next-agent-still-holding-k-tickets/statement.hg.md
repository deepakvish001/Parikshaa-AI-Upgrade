Row me baithe `n` agents ke open tickets ka hisaab rakho aur loaded agents dhundo.

Shuru me agent `i` ke `t[i]` open tickets hain. `q` events kram me hain:

- `1 l r v`: `l` se `r` tak har agent ko `v` naye tickets milte hain.
- `2 l r v`: `l` se `r` tak har agent `v` tickets close karta hai. Jiske `v` se kam hain wo sab close karke `0` par rehta hai.
- `3 p k`: seat `p` se bade seats ki taraf chalo. **Pehla agent `i ≥ p` batao jiske paas abhi kam se kam `k` open tickets hain**, ya `-1` agar koi nahi.

Function `nextLoaded(tickets, events)` likho (Python aur C me: `next_loaded`) jo type `3` wale saare events ke jawab kram me lautaye.
