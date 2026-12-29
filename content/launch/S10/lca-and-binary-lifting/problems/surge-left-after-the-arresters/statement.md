For each strike on pole `u`, find how many volts are left after the surge passes pole `1`.

`n` poles form a tree. Pole `1` is at the substation, and every other pole `i` is joined to pole `parent[i]`. Every pole has an arrester with rating `rating[i]`.

A surge of `w` volts starts at pole `u` and runs towards pole `1`, passing the arresters one by one: first the one on `u`, last the one on pole `1`. An arrester acts only if the surge is **at least its rating**. Then a surge of `s` becomes `s mod rating`.

**Return the volts left after pole `1`.** Strikes are separate from each other.

Write the function `surgeLeft(n, parent, rating, strikes)` (in Python and C: `surge_left`) that returns one number for every strike.
