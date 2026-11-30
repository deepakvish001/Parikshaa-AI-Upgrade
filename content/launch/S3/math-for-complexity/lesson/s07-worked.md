3 more programs, each in C++ and Java. Run them and match the output with the maths above.

**Worked example 1: a doubling loop.** `for (i = 1; i <= n; i *= 2)` with n = 10^6. The values of i are 1, 2, 4, …, 524288 (that is 2^19). The next value, 2^20 = 1048576, is past n. So the loop runs 20 times, which is ⌊log₂ n⌋ + 1 = 19 + 1. The program also prints the integer log₂ the fast way, and 2 big powers of two.

**Worked example 2: a sum, by loop and by formula.** For n = 10^5 the loop does 10^5 additions and the formula does 1 multiplication. Both give 5000050000, which is above 2^31 − 1, so both use 64-bit variables. The second half checks 1 + 2 + 4 + … + 2^10 = 2^11 − 1 = 2047.

**Worked example 3: the harmonic loop.** With n = 10^6 the double loop over multiples does 13970034 steps. Compare it with n ln n ≈ 13815510: very close. A plain double loop over all pairs would do n · n = 10^12 steps, about 70000 times more.
