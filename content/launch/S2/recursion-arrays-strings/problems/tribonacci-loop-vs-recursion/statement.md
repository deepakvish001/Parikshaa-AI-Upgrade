In a village, a story spreads during the Diwali week. On each day, everyone who heard it on any of the last three days tells it to one new person. The village headman, Ramesh ji, writes the number of new listeners in his diary as `T(0), T(1), T(2), ...`:

- `T(0) = 0`, `T(1) = 1`, `T(2) = 1`.
- `T(n) = T(n - 1) + T(n - 2) + T(n - 3)` for `n ≥ 3`.

So the diary reads `0, 1, 1, 2, 4, 7, 13, 24, ...`. These are the **Tribonacci numbers**.

You get `t` questions. For each `n`, **print `T(n)` modulo `1000000007`**.

The numbers grow very fast: `T(74)` is already too big for a 64-bit integer. So take `% 1000000007` after every addition.

`n` can be as large as `100000`. The recursion straight from the definition makes about `1.84^n` calls and is far too slow even for `n = 40`. Write the function with a **loop** that keeps only the last three values:

- `tribMod(n)` returns `T(n) % 1000000007`.
