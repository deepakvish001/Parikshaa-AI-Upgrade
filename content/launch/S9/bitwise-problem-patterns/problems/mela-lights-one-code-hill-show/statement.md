**Find the smallest non-negative integer `x` such that the array `a[i] ^ x` is a hill, or `-1` if no code does.** Here `^` is bitwise XOR.

There are `n` values `a[i]`. The new values form a **hill** if they **strictly rise** from the first to one peak, and then **strictly fall** to the last. The peak can be any position, also the first or the last one, so a row that only rises or only falls is a hill too.

Write the function `hillCode(n, a)` (in Python and C: `hill_code`) that returns this code.
