**`d` minute ka operation, jo bina ruke chalta hai, sabse pehle kis minute shuru ho sakta hai, batao.** Agar aisa koi minute nahi hai, to jawab `-1` hai.

- `n` duty slots hain. Slot `i` ek doctor ka hai, jiska role `role[i]` hai: `S` yaani surgeon ya `A` yaani anaesthetist.
- Wo doctor minute `l[i]` se minute `r[i]` tak maujood hai, aur minute `r[i]` par ja chuka hota hai.
- Operation ke har pal kam se kam `p` surgeons aur kam se kam `q` anaesthetists chahiye. Beech me doctors badal sakte hain; sirf ginti matter karti hai.

Function `earliestStart(n, p, q, d, role, l, r)` likho (Python aur C me: `earliest_start`).
