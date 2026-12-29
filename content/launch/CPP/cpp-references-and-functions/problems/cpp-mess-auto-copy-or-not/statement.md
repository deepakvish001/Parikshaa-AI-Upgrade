Write `int handle(Register& reg, int kind, int i, int x, int j)` for a register of the meal coupons of `n` students, numbered from `1`. `reg.coupons(i)` returns a **reference** to the coupons of student `i`.

- Kind `1`, a meal: take `x` coupons from student `i` and return what is left.
- Kind `2`, a question: return what would be left after a meal of `x`. The register must not change.
- Kind `3`, a gift: move `x` coupons from student `i` to student `j` and return what `i` has afterwards. If `i` and `j` are the same, nothing changes.

In every kind, if `i` has fewer than `x` coupons, change nothing and return `-1`.

The program calls your function and prints; in kinds `1` and `2` it passes `j = i`.
