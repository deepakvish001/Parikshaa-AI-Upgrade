Sharma ji runs a sweet shop. The true exchange rate of his festival tokens is the number `p / q`. His rate board can only show **`a` tokens for `b` boxes**, where `a` and `b` are whole numbers with `1 ≤ a ≤ A` and `1 ≤ b ≤ B`. The board has room for only that many digits, so **both** numbers are limited.

**For each case, find the fraction `a / b` allowed on the board that is closest to `p / q`**, which means `|a/b - p/q|` is as small as possible. If two different values are equally close, take the smaller value. Print it in lowest terms (`a` and `b` with no common divisor above 1).

Write the function `bestPair(p, q, A, B)` (in Python and C: `best_pair`) that returns `a` and `b`.
