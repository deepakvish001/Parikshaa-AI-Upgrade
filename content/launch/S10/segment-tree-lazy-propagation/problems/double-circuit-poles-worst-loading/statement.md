A long power line has `n` spans. Every span carries two circuits, circuit `1` and circuit `2`. At the start circuit `1` of span `i` carries `a[i]` kW and circuit `2` carries `b[i]` kW. A load can be negative: rooftop solar sends power back.

The control room performs `q` actions:

- `1 c l r x`: the load of circuit `c` on every span from `l` to `r` changes by `x`.
- `2 l r`: on every span from `l` to `r` the two circuits are swapped. Each takes the other's load.
- `3 c l r`: on every span from `l` to `r`, circuit `c` is set to **mirror** the other circuit: it now carries the same load as the other one. The other circuit does not change.
- `4 l r`: report three numbers for spans `l` to `r`: the largest load on circuit `1`, the largest load on circuit `2`, and the largest **total** of the two circuits on one span.

**Answer every action of type 4.**

Write the function `worstLoading(n, a, b, ops)` (in Python and C: `worst_loading`) that returns one triple per report.
