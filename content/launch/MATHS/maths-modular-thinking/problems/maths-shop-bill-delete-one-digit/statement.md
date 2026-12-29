A very long number is given as a string of digits `s`. Exactly **one** digit must be erased; the others keep their order and are read as a number. Leading zeros are allowed and do not change its value.

**Find the smallest remainder by `k` that can be got, and the position of the digit to erase.**

- The remainder of `x` by `k` is what is left after taking away as many whole `k` as possible: 17 by 5 leaves 2.
- Positions start at `1` from the left.
- If several positions give the smallest remainder, take the smallest position.

Write the function `bestDelete(s, k)` (in Python and C: `best_delete`) that returns the remainder and the position.
