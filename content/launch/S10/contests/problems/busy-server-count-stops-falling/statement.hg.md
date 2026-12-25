Ek data centre me `n` servers hain. Server `i` ka ek tay **agla server** `to[i]` hai, jo khud `i` bhi ho sakta hai.

Second `0` par har server ke paas ek job queue hai. Har second me saare servers ek saath kaam karte hain: har server apni saari queues agle server ko de deta hai. Server second `t` par **busy** hai agar us pal uske paas kam se kam ek queue hai.

Dashboard busy servers ki ginti dikhata hai. Kisi second ke baad ye number kabhi nahi badalta.

**Wo sabse chhota second `t` batao jiske baad se number hamesha wahi rehta hai, aur wo number bhi.**

Function `steadyMoment(n, to)` likho (Python aur C me: `steady_moment`) jo dono lautaye.
