The 4 worked examples sit in the sections they teach. Here they are side by side with the dry-run program, so you can pick 1 and run it again.

| program | section | what it does | what it shows |
|---|---|---|---|
| example 1: the sieve to 10^7 | the sieve | counts the primes up to 10, 100, ..., 10^7 and between 10^6 and 2 · 10^6, and counts the crossings | start at `p * p`, stop at `p * p > N`, prefix counts, about 2.28 crossings per number |
| example 2: a value for every x | the sieve | builds `spf`, d, σ and φ for all x up to 10^6 and checks them against the formulas | the SPF walk, the multiples walk, N ln N and N ln ln N |
| example 3: tanks, gaps and the lcm | gcd and lcm properties | the gcd after adding x to every tank, the gcd outside a range, and the lcm with a cap of 10^18 | gcd of differences, `gcd(pre[l - 1], suf[r + 1])`, the test `q > cap / b` |
| example 4: trial division and n! | factorization | factorizes 6 numbers, prints the tries, and checks Legendre's formula | the shrinking bound, the leftover prime, dividing n instead of building p^k |
| the dry-run program | dry run | fills `spf` for 2 to 24 and factorizes 24 | the table, step by step |

Each program checks its fast answer against a slow, obvious one where that is cheap: example 2 checks every value against the formula, example 3 compares the fast gcd with the direct fold, and example 4 counts p in each of 1 to 100. If you change a program and that check stops agreeing, your change broke the idea. Find out why before you read on.

**Guess first.** In example 1, how many primes lie between 51 and 100? `cnt[100] - cnt[50]` = 25 − 15 = 10. In example 2, which x ≤ 100 has the most divisors? 60, 72, 84, 90 and 96 all have 12, and 60 comes first. What is d(720)? 720 = 2^4 · 3^2 · 5, so 5 · 3 · 2 = 30. In example 3, what is the answer for x = 5? gcd(22, 12) = 2. In example 4, how many tries does 97 take? i = 2 to 9, since 10 · 10 > 97: 8 tries. What is the exponent of 5 in 1000!? 200 + 40 + 8 + 1 = 249.

**Change them.** In example 1, set N to 10^6: the last line of counts becomes 78498, and the run gets about 10 times faster. In example 2, start the multiples walk at k = 2 instead of 1: every d drops by 1 and every σ by 1, and the check finds 1000000 disagreements: every x lost its divisor 1. In example 3, add a 5th tank of 50 litres: the differences now include 33, so g = gcd(12, 33) = 3, and no answer can be above 3. In example 4, rewrite `powerInFactorial` to build `pk = p, p * p, ...` while `pk <= n`: for p = 999983 and n = 10^18 the 4th power overflows `long long`, and the loop goes wrong. Dividing n is the safe form.
