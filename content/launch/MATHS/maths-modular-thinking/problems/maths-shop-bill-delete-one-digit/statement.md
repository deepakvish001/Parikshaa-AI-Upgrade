A shopkeeper has a very long bill number, given as a string of digits `s`. Exactly **one** digit of it must be erased. The other digits close up and keep their order, and the result is read as a number. Leading zeros are allowed and do not change its value.

The **remainder** of a number `x` by `k` is what is left after taking away as many whole `k` as possible. For example, the remainder of 17 by 5 is 2.

**Find the smallest remainder by `k` that can be got, and the position of the digit to erase.** Positions start at `1` from the left. If several positions give the smallest remainder, take the smallest position.

Write the function `bestDelete(s, k)` (in Python and C: `best_delete`) that returns the remainder and the position.
