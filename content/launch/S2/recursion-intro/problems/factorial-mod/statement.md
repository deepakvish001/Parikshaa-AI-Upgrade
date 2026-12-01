At the kite festival, Arjun has `n` kites, all of different colours. He wants to fly them one after another and wonders: **in how many different orders can he fly them?** The first kite can be any of the `n`, the next any of the `n - 1` left, and so on, so the answer is `n! = n · (n - 1) · ... · 2 · 1`. With no kites there is exactly one order (do nothing), so `0! = 1`.

These numbers grow very fast, so **print `n!` modulo `1000000007`** (the remainder after dividing by `1000000007`).

You get `t` questions. Write it with one recursive function and no loop:

- `factMod(n)` returns `n! % 1000000007`.
- The base case is `n ≤ 1`: `0! = 1! = 1`.
- In the recursive case, `factMod(n)` is `n · factMod(n - 1)`, and you take `% 1000000007` **after every multiply**, using 64-bit numbers (`long long` in C++, `long` in Java).

The recursion goes at most 5000 calls deep.
