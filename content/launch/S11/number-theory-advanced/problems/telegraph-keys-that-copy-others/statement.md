A telegraph training room has a screen that shows a code, and a prime number `p` is fixed for the room. There are `n` keys. Key `i` carries the number `keys[i]`.

To practise with one key, the screen is reset to `1`. Each press of the key multiplies the code by the number of that key, and the screen keeps only the remainder after dividing by `p`.

Key `i` **can copy** key `j` if pressing key `i` some number of times (zero or more) can make the screen show `keys[j]`.

**Count the ordered pairs `(i, j)` with `i ≠ j` such that key `i` can copy key `j`.** Two keys with the same number are still different keys.

Write the function `countCopies(p, keys)` (in Python and C: `count_copies`) that returns this count.
