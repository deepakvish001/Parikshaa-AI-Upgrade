Worked examples 1 to 3 sit in the sections they teach. Here is all of them side by side, with the 4th, so you can pick 1 and run it again.

| program | section | what it does | what it shows |
|---|---|---|---|
| example 1: a polynomial at a huge x | fixing negatives | Horner for P(x) = 3x^3 − 5x^2 + 7x − 2 at 6 values of x, checked term by term | reduce x first, `norm` for negative coefficients, `(a - b + MOD) % MOD` |
| example 2: powers, small and huge | binary exponentiation | 3^45, 3^(10^18) and its 84 multiplications, loop against recursion on 1000 pairs, powers mod the prime 10^18 + 9 | the invariant loop, `1 % m`, `__int128` and double-and-add |
| example 3: inverses and C(n, r) | the division question | inverses, fractions, the trap for 12, exponent reduction and its trap for 0, factorial tables | Fermat, mod M − 1, `invFact` walked down |
| example 4: dance routines | this section | w(n) for n up to 10^18 by a 3 × 3 matrix power | binary exponentiation on matrices |
| the dry-run program | dry run | 3^45 mod M, 1 line per bit | the loop, step by step |

**Worked example 4: dance routines.** A dancer climbs a staircase of n steps. Each move is a 1-step walk, a 2-step jump in 2 styles, or a 3-step leap in 3 styles. How many routines climb exactly n steps, mod M? Look at the last move: w(n) = w(n − 1) + 2w(n − 2) + 3w(n − 3), with w(0) = 1 (the empty routine), w(1) = 1 and w(2) = 1 + 2 = 3. A loop gives w(n) in n steps. That is fine for n = 10^6 and impossible for n = 10^18.

The matrix T from the binary exponentiation section moves the window [w(k), w(k − 1), w(k − 2)] 1 step forward. So [w(n), w(n − 1), w(n − 2)] = T^(n − 2) · [w(2), w(1), w(0)], and w(n) is the top row of T^(n − 2) times [3, 1, 1]. The program builds T^(n − 2) with the same loop as `powMod`: `mul` multiplies 3 × 3 matrices, and the identity is the start. Each entry of a product is a sum of 3 terms. The program takes `% MOD` after each term, so every partial sum stays below about 1.1 · 10^18. It checks the matrix answer against the loop for every n ≤ 2000, then prints w(10^18) after 100 matrix products: 60 squarings and 40 multiplications, since 10^18 − 2 has 60 bits and 40 of them are 1.

**Guess first.** w(3) = 3 + 2 · 1 + 3 · 1 = 8 and w(4) = 8 + 6 + 3 = 17. In example 1, P(10) = 3000 − 500 + 70 − 2 = 2568. In example 2, how many loops does b = 45 take? 6, since 45 has 6 bits. In example 3, what does 1/4 print? 250000002, since 4 · 250000002 = 1000000008.

**Change them.** In example 1, replace `norm(ci)` by `ci`: P(2) is still 16, but P(M) prints −2 and the check says MISMATCH. In example 2, start with `result = 1` instead of `1 % m`: `2^0 mod 1` prints 1. In example 3, reduce the exponent mod `MOD` instead of `MOD - 1`: the 2 values for 2^(10^18) no longer agree. In example 4, drop the `% MOD` inside `mul`: the entries pass 9.2 · 10^18, and the check finds 1949 mismatches for n ≤ 2000.
