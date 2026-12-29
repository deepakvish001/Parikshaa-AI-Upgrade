`n` junctions ek tree banate hain, junction `1` headworks par aur har doosra junction `i` `parent[i]` se juda. Junction `i` ke talab me `water[i]` litre paani hai.

`u` se `v` ke raaste par kaam karta crew **raaste ke har talab se, aur raaste ke kisi junction se theek ek nahar door wale har talab se** paani le sakta hai. Queries:

- `1 w x`: `w` ke talab me ab `x` litre hai.
- `2 u v`: `u` aur `v` ke raaste ke liye **crew jitna paani le sakta hai uska total print karo**. Har talab ek hi baar gina jaata hai.

Function `waterNearRoute(n, parent, water, queries)` likho (Python aur C me: `water_near_route`) jo type 2 queries ke jawab kram se lautaye.
