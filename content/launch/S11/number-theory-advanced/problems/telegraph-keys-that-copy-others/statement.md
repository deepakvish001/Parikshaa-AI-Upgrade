A prime number `p` is fixed, and there are `n` keys; key `i` carries the number `keys[i]`. **Count the ordered pairs `(i, j)` with `i ≠ j` such that key `i` can copy key `j`.**

- To use one key, the screen is reset to `1`. Each press multiplies the code by the number of that key, and only the remainder after dividing by `p` is kept.
- Key `i` **can copy** key `j` if pressing key `i` some number of times (zero or more) can make the screen show `keys[j]`.
- Two keys with the same number are still different keys.

Write the function `countCopies(p, keys)` (in Python and C: `count_copies`) that returns this count.
