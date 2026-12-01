A computer stores a whole number in a fixed number of **bits** (0s and 1s). An `int` has **32 bits**. One bit is used for the sign, so the rest can count up to 2^31 − 1 = **2147483647**, and down to −2147483648.

A `long long` (C++) or `long` (Java) has **64 bits**, so it goes up to about 9.2·10^18. That is enough for nearly everything in S1 to S4.

Remember three numbers:

- **2147483647** (about 2·10^9): the largest `int`.
- **10^9 + 10^9 = 2·10^9**: still fits, just.
- **10^5 × 10^5 = 10^10**: does not fit; needs 64 bits.
