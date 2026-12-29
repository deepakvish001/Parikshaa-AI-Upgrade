Under range add, swap and copy on two circuits, report their largest loads in a range.

A line has `n` spans, each with circuits `1` and `2`. At the start circuit `1` of span `i` carries `a[i]` kW and circuit `2` carries `b[i]` kW. A load can be negative.

There are `q` actions:

- `1 c l r x`: the load of circuit `c` on every span from `l` to `r` changes by `x`.
- `2 l r`: on every span from `l` to `r` the two circuits swap loads.
- `3 c l r`: on every span from `l` to `r`, circuit `c` is set to **mirror** the other circuit: it now carries the other one's load. The other does not change.
- `4 l r`: report three numbers for spans `l` to `r`: the largest load on circuit `1`, the largest load on circuit `2`, and the largest **total** of the two circuits on one span.

**Answer every action of type 4.**

Write the function `worstLoading(n, a, b, ops)` (in Python and C: `worst_loading`) that returns one triple per report.
