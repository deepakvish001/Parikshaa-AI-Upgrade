Ek delta canal network me `n` junctions tree ki tarah jude hain, junction `1` headworks par aur har doosra junction `i` junction `parent[i]` se juda. Har junction par ek talab hai jisme `water[i]` litre paani hai.

Junction `u` se junction `v` ke raaste par kaam karta pump crew **raaste ke har talab se, aur raaste ke kisi junction se theek ek nahar door wale har talab se** paani le sakta hai. Queries ko kram se process karo:

- `1 w x`: junction `w` ke talab me ab `x` litre hai.
- `2 u v`: `u` aur `v` ke raaste par **crew jitna paani le sakta hai uska total print karo**. Har talab ek hi baar gina jaata hai.

Function `waterNearRoute(n, parent, water, queries)` likho (Python aur C me: `water_near_route`) jo type 2 queries ke jawab kram se lautaye.
