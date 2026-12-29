A very long token number is printed one digit at a time, from the left, and `k` is the divisor. After each digit, the digits so far form a number; that is a **lucky moment** if the number is divisible by `k` (remainder `0`). The finished token goes to the counter numbered by the remainder of the whole token divided by `k`.

**Find how many lucky moments there are, and the counter number.**

Write the function `tokenCounter(token, k)` (in Python and C: `token_counter`) that returns these two numbers. The token is given as text, because it can be far too long for any number type.
