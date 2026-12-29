For each query, find the pole on the route from `u` to `v` that is closest to the middle by cable length.

There are `n` poles. Pole `1` is at the substation. Every other pole `i` has one cable of `length[i]` metres to pole `parent[i]`, one step closer to pole `1`.

The answer must be a **pole of the route** (`u` and `v` also count). **Choose the pole where the cable distance to `u` and the cable distance to `v` are as close to each other as possible.** If two poles are equally good, take the one nearer to `u`.

There are `q` queries. Write the function `testPoles(n, parent, length, queries)` (in Python and C: `test_poles`) that returns one pole for every query.
