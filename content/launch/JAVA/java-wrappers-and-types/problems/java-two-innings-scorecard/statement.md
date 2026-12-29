**Write two methods** for a player's scores `a` and `b` in two innings. Both are `Integer`; `null` means the player did not bat. Scores can be negative (bonus and penalty points).

`static String compare(Integer a, Integer b)` returns:
- `NONE` if both are `null`
- `ONE` if exactly one is `null`
- `SAME` if the two numbers are equal
- `UP` if `b` is larger than `a`, otherwise `DOWN`

`static int total(Integer a, Integer b)` returns the sum, counting `null` as `0`.
