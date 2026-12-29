`n` junctions ek tree banate hain, junction `1` par headworks. Har doosre junction `i` se `parent[i]` tak ek nahar hai. Junction `i` ko `need[i]` unit paani chahiye.

Jab `u` par `v` ki taraf `w` unit paani chhoda jaata hai, to wo ikloute raaste se chalta hai. Raaste ka har junction, `u` se `v` tak dono samet, bache hue paani se apni poori zaroorat le leta hai. Queries:

- `1 u v w`: **raaste ka wo pehla junction print karo jise poori zaroorat nahi mil paati**, ya `0` agar sabko mil jaati hai. Kuch store nahi hota: zarooratein nahi badalti.
- `2 u x`: sookha. `u` ke subtree ke har junction (`u` aur headworks se door uske neeche ke saare junctions) ki zaroorat ab `x` unit badh jaati hai.

Function `waterRunsOut(n, parent, need, queries)` likho (Python aur C me: `water_runs_out`) jo type 1 queries ke jawab kram se lautaye.
