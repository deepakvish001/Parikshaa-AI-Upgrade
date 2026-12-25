An electricity board has `n` poles. Pole `1` stands at the substation. Every other pole `i` has one cable, of `length[i]` metres, to the pole `parent[i]`, which is one step closer to the substation.

A fault is reported somewhere on the route from pole `u` to pole `v`. A test box can be fitted only **on a pole of this route** (the ends `u` and `v` also count). **Find the pole where the cable distance to `u` and the cable distance to `v` are as close to each other as possible.** If two poles are equally good, take the one nearer to `u`.

Answer `q` such reports. Write the function `testPoles(n, parent, length, queries)` (in Python and C: `test_poles`) that returns one pole for every report.
