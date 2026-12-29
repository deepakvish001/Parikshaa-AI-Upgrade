Gol route par har ride ke aakhri halt wale stop ka code nikaalo.

`n` stops, `1` se `n` numbered, ring banate hain, number order me nahi. Stop `p` ka code `code[p]` hai, aur `next[p]` uske theek baad wala stop, **circular linked list** jaisa.

Ride stop `a` se shuru hoti hai; shuttle `s` stops aage jaakar rukti hai, aur aisa `t` baar karti hai.

**`q` rides me se har ek ke aakhri halt wale stop ka code print karo.**

`findStops(n, code, next, queries)` likho (Python aur C me: `find_stops`), rides `(a, s, t)` ke saath, jo end codes lautaye. Nodes banao ya seedhe arrays use karo.

> **Note:** `s` aur `t` dono `10^9` ho sakte hain: har hop chalna bahut dheema hai, aur `s · t` `10^18` ho sakta hai, jo 32 bits me nahi aata.
