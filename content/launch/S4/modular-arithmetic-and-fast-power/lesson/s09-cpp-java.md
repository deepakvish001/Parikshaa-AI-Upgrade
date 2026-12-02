The ideas are the same in both languages. The differences are in types, a few names and 1 compiler extension.

| task | C++ | Java |
|---|---|---|
| the modulus | `const long long MOD = 1000000007;` | `static final long MOD = 1000000007L;` |
| a remainder in 0..M − 1 | `(x % MOD + MOD) % MOD` | `Math.floorMod(x, MOD)` |
| a product of 2 values below M | `a * b % MOD` on `long long` | `a * b % MOD` on `long` |
| a product mod m up to 10^18 | `(__int128) a * b % m` | double-and-add, or `Math.multiplyHigh` with care |
| test and drop the lowest bit | `b & 1`, `b >>= 1` | `(b & 1) == 1`, `b >>= 1` |
| a library check | none built in | `BigInteger.valueOf(a).modPow(...)`, slow, for testing only |
| a 3 × 3 matrix | `array<array<long long, 3>, 3>` | `long[][]` |

**int times int.** In both languages, `int * int` is computed in `int`, even when you store it in a `long`. With `int a, b` below M, `long x = a * b;` overflows before the assignment. Keep the values in `long long` or `long`, or cast 1 factor first: `(long long) a * b` in C++, `(long) a * b` in Java.

**`1e9 + 7` and `pow`.** In C++, `1e9 + 7` is a `double`. `const int MOD = 1e9 + 7;` compiles and is exact, but `x % (1e9 + 7)` does not compile. `pow(a, b)` from `<cmath>` also works in `double`, and its big results are not exact. Never use it for a modular power; write `powMod`. And never name your own function `pow`: it clashes with the library one.

**`%` and `Math.floorMod`.** Java's `%` behaves like C++'s: the result has the sign of the left side. `Math.floorMod(-7, 5)` is 3, and it takes `long` arguments too. C++ has no such function, so write your own `norm`, as worked example 1 does.

**`__int128` in C++.** `cout` cannot print an `__int128`. Cast the result back to `long long` after the `% m`, as worked example 2 does. Java has no 128-bit type, so its version of worked example 2 uses the doubling loop; both print the same lines.

**Unsigned arithmetic for a test generator.** Worked example 2 makes 1000 pseudo-random pairs with a multiply-and-add on 64 bits. C++ uses `unsigned long long`, where overflow wraps by the rules. Java has no unsigned `long`, but its `long` also wraps on overflow, and `>>>` shifts in zeros, so `s >>> 34` gives the same bits as the C++ `s >> 34`.

**Speed.** 10^5 queries of a 60-step power are about 10^7 multiplications and as many `%`: well under a second in both languages. `BigInteger.modPow` per query creates new objects every time and is much slower. Use it only to check your answers.
