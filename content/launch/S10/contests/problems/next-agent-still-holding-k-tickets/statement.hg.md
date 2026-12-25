Ek IT helpdesk me `n` agents ek row me baithte hain. Shuru me agent `i` ke paas `t[i]` open tickets hain. Din me `q` events ek ke baad ek aate hain:

- `1 l r v`: `l` se `r` tak har agent ko `v` naye tickets milte hain.
- `2 l r v`: `l` se `r` tak har agent `v` tickets band karta hai. Jiske paas `v` se kam open tickets hain wo sab band kar deta hai aur `0` par rehta hai.
- `3 p k`: lead seat `p` par khada hai aur badi seats ki taraf chalta hai. **Pehla agent `i ≥ p` batao jiske paas abhi kam se kam `k` open tickets hon**, ya `-1` agar aisa koi nahi.

Function `nextLoaded(tickets, events)` likho (Python aur C me: `next_loaded`) jo saare type `3` events ke jawab, usi order me, lautaye.
