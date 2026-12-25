The poles of a village line form a tree with `n` poles. Pole `1` is at the substation, and every other pole `i` is joined to pole `parent[i]`. Every pole carries a surge arrester with rating `rating[i]`.

Lightning puts a surge of `w` volts on pole `u`. The surge runs towards the substation and passes the arresters one by one: first the one on pole `u`, last the one on pole `1`. An arrester acts only if the surge is **at least its rating**. Then it throws away whole multiples of the rating: a surge of `s` becomes `s mod rating`.

**For each lightning strike, find how many volts are left after pole `1`.** Strikes are separate from each other.

Write the function `surgeLeft(n, parent, rating, strikes)` (in Python and C: `surge_left`) that returns one number for every strike.
