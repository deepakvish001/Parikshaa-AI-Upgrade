The hostel mess prints a very long token number, one digit at a time, from the left. The mess uses the divisor `k`. Each time a new digit is printed, the digits printed so far form a number. That moment is a **lucky moment** if the number is divisible by `k` (dividing by `k` leaves remainder `0`).

The finished token goes to the counter whose number is the remainder of the whole token divided by `k`.

**Find how many lucky moments there are, and the counter number.**

Write the function `tokenCounter(token, k)` (in Python and C: `token_counter`) that returns these two numbers. The token is given as text, because it can be far too long for any number type.
