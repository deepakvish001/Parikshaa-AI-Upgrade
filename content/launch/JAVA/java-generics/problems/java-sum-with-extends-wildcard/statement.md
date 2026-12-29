Write two methods over registers of amounts, which may store `Integer`, `Long`, a mix, or a class `Dozen extends Number`. **Each entry counts as at most `cap`** (a larger entry counts as `cap`). Negative amounts are returns.

- `static long total(List<? extends Number> register, long cap)`: the sum of all entries after the limit; `0` for an empty register.
- `static int biggest(List<? extends List<? extends Number>> registers, long cap)`: the number (from `1`) of the register with the largest such total; on a tie the smallest number.

`Dozen`'s `longValue()` is twelve times the dozens. The program calls `total` for each register, then `biggest` once.
