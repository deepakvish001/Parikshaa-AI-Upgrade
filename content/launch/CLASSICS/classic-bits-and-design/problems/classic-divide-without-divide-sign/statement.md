The mess manager of a hostel splits an amount `a` into plates of cost `b`. Both are signed 32-bit integers, because the account book also records dues as negative numbers. His old calculator can add, subtract, compare and shift, but its multiply, divide and remainder buttons are broken.

**For each of the `t` pairs, find the quotient `a / b` without using multiplication, division or remainder.** The quotient is cut toward zero: `-7 / 2` is `-3`. One case does not fit in 32 bits: `-2147483648 / -1`; answer `2147483647` for it.

Write the function `fullShares(a, b)` (in Python and C: `full_shares`) that returns the quotient.
