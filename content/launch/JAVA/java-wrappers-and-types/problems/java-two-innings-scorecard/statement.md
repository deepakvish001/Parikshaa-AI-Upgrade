A club match has two innings. For every player the program holds two `Integer` values, `a` and `b`. A player who did not bat in an innings has `null` there. Scores include bonus and penalty points, so they can be negative.

**Write two methods.** `static String compare(Integer a, Integer b)` returns:
- `NONE` if both are `null`
- `ONE` if exactly one is `null`
- `SAME` if the two numbers are equal
- `UP` if `b` is larger than `a`, otherwise `DOWN`

`static int total(Integer a, Integer b)` returns the sum, counting `null` as `0`.
