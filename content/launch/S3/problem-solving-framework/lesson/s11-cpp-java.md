**C++:**

- Write the brute first and make sure it is right on small inputs. Only then can a stress test trust it.
- Keep only the macros you really use in your template. A page of macros hides bugs and is hard to read, for you and for an interviewer.
- `%` of a negative number is negative or 0. Test even with `x % 2 == 0`; fix residues with `((x % m) + m) % m`.
- For a fixed-seed generator, use your own formula on `unsigned long long`. `rand()` and `uniform_int_distribution` can differ between compilers.

**Java:**

- Java code is longer, so save time with helper methods and clear names: `countBrute`, `countFast`, `nextInt`. Keep only the I/O in `main`.
- `static` helper methods in `Main` are enough; a contest solution needs no extra classes.
- `Math.floorMod(x, m)` gives a residue from 0 to m - 1.
- `long` arithmetic wraps by a fixed rule, and `>>>` shifts in zeros, so the generator formula gives the same numbers as in C++.

**Both:** counts of pairs pass 2^31 quickly, so keep them in 64 bits.
