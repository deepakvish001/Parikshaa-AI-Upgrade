You get `t` questions, each with `n`. **Print `n!` modulo `1000000007`** (the remainder after dividing by `1000000007`), using recursion. Here `n! = n · (n - 1) · ... · 2 · 1`, and `0! = 1`.

You get `t` questions. Write it with one recursive function and no loop:

- `factMod(n)` returns `n! % 1000000007`.
- The base case is `n ≤ 1`: `0! = 1! = 1`.
- In the recursive case, `factMod(n)` is `n · factMod(n - 1)`, and you take `% 1000000007` **after every multiply**, using 64-bit numbers (`long long` in C++, `long` in Java).

The recursion goes at most 5000 calls deep.
