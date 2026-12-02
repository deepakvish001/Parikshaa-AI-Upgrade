The ideas are the same in both languages. The differences are in types, memory and a few names.

| task | C++ | Java |
|---|---|---|
| sieve flags for 10^7 | `vector<char>` (10 MB) or `vector<bool>` (1.25 MB) | `boolean[]` (10 MB) |
| an `spf` or count table for 10^7 | `vector<int>`, 40 MB | `int[]`, 40 MB |
| a 64-bit loop variable | `long long p`, `long long i` | `long p`, `long i`, and `(int) j` to index |
| gcd | `std::gcd` (C++17) or your own `gcdOf` | your own `gcdOf`; `BigInteger.gcd` only for huge values |
| a product that may pass 2^63 − 1 | `(__int128) a * b` | `Math.multiplyHigh(a, b)`, or the test `a > C / b` |
| exact ⌊√n⌋ for n up to 10^18 | `sqrtl`, then fix by ±1 | `Math.sqrt`, then fix by ±1 |
| a negative remainder | `(a % m + m) % m` | `Math.floorMod(a, m)` |

**Indexing with 64-bit loops in Java.** An array index in Java must be an `int`. If the loop variable is `long j` (so that `p * p` cannot overflow), index with `composite[(int) j]`. In C++ a `long long` index just works.

**Name clashes in C++.** `using namespace std` brings in many names. `gcd` and `lcm` are in `<numeric>`, and C++17 also has special maths functions such as `std::legendre`, a polynomial that has nothing to do with factorials. Worked example 4 first named its function `legendre`, and g++ refused: the call was ambiguous. So it is `powerInFactorial`. Pick names that no library uses: `gcdOf`, `lcmCapped`, `factorTrial`.

**Memory in Java.** A `boolean[]` of 10^7 + 1 entries is about 10 MB, and an `int[]` of the same size about 40 MB. Java's default limit in most judges is 256 MB, so 1 sieve and a few `int` tables of 10^7 fit, but count them: 6 such tables already take 240 MB. A `long[]` of 10^7 is 80 MB. In C++, use `vector` and never a local array of that size: a local array lives on the stack, which is often only 8 MB.

**Output for many queries.** 10^5 lines of output is slow with `endl` in C++ or `System.out.println` in Java. Build a `string` with `'\n'` in C++, or a `StringBuilder` in Java, and print once.

**What the next chapter needs.** In both languages, `%` of a negative number is negative: `-7 % 3` is `-1`. `(a % m + m) % m` in C++ and `Math.floorMod(a, m)` in Java give the remainder from 0 to m − 1. And `1e9 + 7` in C++ is a `double`; write `const long long MOD = 1000000007;`. In Java, multiply 2 values as `long` and only then take `%`. Modular arithmetic is the topic of the next chapter; this one only needs plain 64-bit integers.
