Count the ways to set `n` bells so that the second mover wins.

- Meera sets bell `i` to setting `A`, giving `a[i]` pending strikes, or `B`, giving `b[i]`.
- Then Kabir and Meera take turns, **Kabir first**. A turn picks one bell and removes **one or more** of its strikes.
- Whoever removes the last strike of all **wins**. Both play as well as possible.

**Count the settings with which Meera wins**, modulo `1000000007`, and **find the smallest such setting**: the string of `n` letters, compared from bell 1, with `A` before `B`. Settings differ if some bell has a different letter, even when `a[i] = b[i]`.

Write the function `setBells(n, a, b)` (in Python and C: `set_bells`).
