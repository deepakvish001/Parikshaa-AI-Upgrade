The mess keeps a register with the meal coupons of `n` students, numbered from `1`. `reg.coupons(i)` returns a **reference** to the coupons of student `i`.

**Write the function `int handle(Register& reg, int kind, int i, int x, int j)`.**

- Kind `1`, a meal: take `x` coupons from student `i` and return what is left.
- Kind `2`, only a question: return what would be left after a meal of `x` coupons. The register must not change.
- Kind `3`, a gift: move `x` coupons from student `i` to student `j` and return what student `i` has afterwards. `i` and `j` may be the same student; then nothing changes.

In every kind, if student `i` has fewer than `x` coupons, change nothing and return `-1`.

The program reads the register, calls your function and prints. In kinds `1` and `2` it passes `j = i`.
