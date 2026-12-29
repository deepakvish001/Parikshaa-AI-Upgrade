Wo second nikaalo jiske baad busy servers ki ginti kabhi nahi badalti.

- `n` servers hain. Server `i` ka ek tay **agla server** `to[i]` hai, jo khud `i` bhi ho sakta hai.
- Second `0` par har server ke paas ek job queue hai.
- Har second me saare servers ek saath kaam karte hain: har ek apni saari queues agle server ko de deta hai.
- Server second `t` par **busy** hai agar us pal uske paas kam se kam ek queue hai.

**Wo sabse chhota second `t` batao jiske baad busy servers ki ginti hamesha wahi rehti hai, aur wo ginti bhi.**

Function `steadyMoment(n, to)` likho (Python aur C me: `steady_moment`) jo dono lautaye.
