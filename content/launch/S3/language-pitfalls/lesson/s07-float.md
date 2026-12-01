`double` stores numbers in binary. 0.1, 0.2 and 0.3 have no exact binary form, so each is stored slightly off, and `0.1 + 0.2` is 0.30000000000000004 in both languages. So `0.1 + 0.2 == 0.3` is false.

3 habits:

1. **Compare with a tolerance.** `fabs(a - b) < EPS` in C++, `Math.abs(a - b) < EPS` in Java, with `EPS` such as 1e-9. It must be far smaller than the precision the answer needs.
2. **Prefer integers.** Money in paise, not rupees. Distances squared, not square roots. Fractions as 2 integers: `p * q2 == p2 * q`, not `p / q`.
3. **Print with fixed precision.** Print a real answer with a fixed number of decimals, as the statement asks.

Rounding can differ between the 2 languages. C++ `printf` rounds the exact binary value; Java `String.format` rounds the decimal it shows. For values right on a tie, our machine printed:

```text
C++ printf("%.2f %.2f %.2f", 0.125, 2.675, 1.005):  0.12 2.67 1.00
Java String.format, same values:                     0.13 2.68 1.01
```

Judges allow a small error for real answers, so this rarely matters. When you round money, do it in integers.
