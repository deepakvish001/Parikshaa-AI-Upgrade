There are `n` brick kilns along one straight main road. Kiln `i` is at position `x[i]`, and the positions grow with `i`. There are also `m` field tracks. Each track joins two kilns and does not touch the road or other kilns on the way.

Ash falls on the tracks, so a sweeper cart must **drive every track exactly once**, in either direction. The cart starts at kiln `s` and must finish at kiln `s`. Between tracks it may drive along the main road from any kiln to any other. Driving on the road from kiln `a` to kiln `b` costs `|x[a] - x[b]|`.

**Find the smallest total distance the cart must drive on the main road.** The length of the tracks does not count.

Write the function `extraRoad(n, m, s, x, a, b)` (in Python and C: `extra_road`), where track `j` joins `a[j]` and `b[j]`.
