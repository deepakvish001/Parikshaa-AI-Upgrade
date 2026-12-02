**"1 is a prime."** It is not: a prime has exactly 2 divisors, and 1 has 1. A sieve that starts its count at x = 1, or a check `x >= 1`, is off by 1 in every answer. Start at 2, and make sure `cnt[1] = 0`.

**"Primes ≤ n" versus "primes < n".** Read the statement. `cnt[n]` counts n itself if n is prime; `cnt[n - 1]` does not. A test with n = 7 or n = 2 tells them apart.

**Starting the inner loop at p · p with `int`.** For p up to 46340, `p * p` fits in `int`. For a sieve close to 2^31, or a loop that runs p past √N without the outer stop, `p * p` overflows and becomes negative, so `j` starts in the wrong place. Use 64-bit for `p * p` and for `j`.

**Sieving far more than needed.** A sieve to 10^9 needs 1 GB of flags. If the numbers are up to 10^12 but there are only a few, sieve to 10^6 = √(10^12) and use trial division by those primes. The sieve's limit is the square root of the values, not the values.

**Trial division with `i <= sqrt(n)` or `int i`.** `sqrt` works in `double` and can be 1 off near 10^18. `int i` overflows in `i * i` once i passes 46340, which happens for any prime n above about 2 · 10^9. Write `for (long long i = 2; i * i <= n; i++)`.

**Forgetting the leftover prime.** After the loop, if n > 1, it is a prime factor. 2 · 999983 = 1999966 ends the loop with n = 999983, and a program that only prints inside the loop prints "2" and loses half the answer.

**Counting divisors in pairs, and squares.** In the √n loop, i and n / i are 2 divisors, except when i · i = n: then they are the same divisor. 36 has 9 divisors, not 10. The multiples walk has no such trap, since it counts each divisor exactly once.

**`a * b / gcd(a, b)`.** The product overflows long before the lcm does. Always `a / g * b`, and if the lcm itself can pass 10^18, test `a / g > C / b` before you multiply.

**The gcd with negative values.** `%` keeps the sign in C++ and Java, so a gcd of differences can come out negative. Take `abs` of each difference, or of the result.

**Building p^k in Legendre's formula.** `for (pk = p; pk <= n; pk *= p)` overflows when n is near 10^18: the last `pk *= p` passes 2^63 − 1 before the test can stop it. Divide n instead: `while (n > 0) { n /= p; e += n; }`.

**"The SPF walk is O(log x), so the SPF sieve is cheap."** The walk is cheap; the table is not free. `spf` for 10^7 is 40 MB. If you only need "is x prime", flags are 4 to 32 times smaller.

**Misconception: "The sieve is O(N log N)."** The multiples walk over **all** d is N ln N, about 14 steps per number for N = 10^6. The sieve walks the multiples of **primes only**, from p · p, and that is N ln ln N, about 2 to 3 steps per number. The difference is why the sieve to 10^7 finishes in well under a second.
