Count the numbers from 1 to `N` from which you can get a positive multiple of `k` by deleting digits.

- You may **strike out any digits** of the number, or none. The rest keep their order and are read as a number.
- A number is **lucky** if you can make a **positive** number divisible by `k` this way.
- `0` or `00` is not positive and does not count. `05` is read as 5.

**How many numbers from 1 to `N` are lucky?**

Write the function `countLucky(n, k)` (in Python and C: `count_lucky`).
