**`1` se `n` numbered players me se theek `k` players ki har team print karo, phir teams ki ginti.** Team ke andar order se fark nahi: `3` aur `1` ek hi baar `1 3` likha jaata hai.

Har team badhte order me likho, aur teams dictionary order me. `n = 4`, `k = 2` ke liye:

1. 1 2
2. 1 3
3. 1 4
4. 2 3
5. 2 4
6. 3 4

Ek line me ek team, numbers ek space se alag.

Recursive function `pickTeams(n, k, start, cur, lines)` likho (Python aur C me: `pick_teams`; exact parameters starter me hain). `cur` me ab tak chune players hain, aur agla `start` ya usse bada hona chahiye. `start` se upar har agla player `p` try karo: `p` jodo, `start = p + 1` ke saath call karo, `p` hatao. Aisa `p` kabhi try mat karo jiske baad team bharne layak players na bachein. `cur` me `k` players hote hi use `lines` me ek line banao. Kitni teams likhi, wo return karo.
