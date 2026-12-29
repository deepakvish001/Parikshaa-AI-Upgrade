Khuli roads wale walk me `k`-va village dhundo.

`n` villages ka tree hai, village `1` upar; har doosre village `v` se ek road `parent[v]` tak. Shuru me saari roads khuli.

Walk village `1` se shuru hota hai. Village par team camp lagati hai, phir uski khuli roads se ek-ek karke neeche, **chhota village number pehle**, ek road ke peeche sab khatam karke agli. Camp ke kram me villages **aaj ka walk** hain. Band road ke peeche wala village usme nahi.

`q` events hain:

- `1 v`: `v` se `parent[v]` wali road badalti hai: khuli band, band khuli.
- `2 k`: **aaj ke walk me `k`-va village kaunsa hai?** `k` se kam villages hon to `-1`.

Function `campStops(n, parent, events)` likho (Python aur C me: `camp_stops`) jo har type 2 event ka ek jawab lautaye.
