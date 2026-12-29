**Find the smallest total distance the sweeper cart must drive on the main road.** Track lengths do not count.

- `n` brick kilns stand along a straight road; kiln `i` is at position `x[i]`, growing with `i`.
- `m` field tracks each join two kilns and touch neither the road nor other kilns on the way.
- The cart must **drive every track exactly once**, in either direction.
- It starts at kiln `s` and must finish at kiln `s`.
- Between tracks it may drive along the road from any kiln to any other; from `a` to `b` costs `|x[a] - x[b]|`.

Write the function `extraRoad(n, m, s, x, a, b)` (in Python and C: `extra_road`), where track `j` joins `a[j]` and `b[j]`.
