You have met the basics already. In stage S2 you checked if 1 number is prime by trying divisors while `i * i <= n`, you found the gcd with Euclid's rule `gcd(a, b) = gcd(b, a % b)`, you wrote the lcm as `a / gcd(a, b) * b` so that it does not overflow, and you listed divisors in pairs (i, n / i). In stage S3 you saw that a loop over multiples, n/1 + n/2 + ... + n/n steps, costs only O(n log n). Keep all of that. This chapter starts where it stopped.

The S2 tools work on **1 number**. Contest problems rarely give you 1 number. They give you **many numbers, a whole range, or 1 huge number**:

- "q ≤ 10^5 queries, each x ≤ 10^6: factorize x." Trial division costs up to 1000 tries per query, so 10^8 in all. A table built once answers each query in about 20 steps.
- "For every x from 1 to 10^6, find its number of divisors." Checking each x up to √x is about 6.7 · 10^8 steps. Walking the multiples of every d is 1.4 · 10^7.
- "n ≤ 10^18." Now even √n is 10^9, too slow. Only a formula or a gcd works.

So the real skill here is **reading the constraints** and picking the tool. Here is the map for the whole chapter:

| what the input looks like | the tool | cost |
|---|---|---|
| 1 number up to 10^12 | trial division up to √n | about 10^6 tries |
| many numbers up to 10^6 or 10^7 | a sieve built once, then a look-up | about n log log n, then O(1) or O(log x) per query |
| many numbers up to 10^12 | trial division by the sieved primes ≤ 10^6 only | 78498 tries per number |
| a value for **every** x up to 10^6 | walk the multiples of every d | about N ln N |
| a list of numbers and their common divisor | gcd folded over the list, prefix and suffix gcd | O(n + log of the values) |
| n! with n up to 10^18 | Legendre's formula | about log_p n divisions |

The chapter has 3 parts. **The sieve** finds every prime up to 10^7 in a fraction of a second, and its cousin, the smallest-prime-factor sieve, factorizes any number up to 10^7 in O(log x). **gcd and lcm properties** turn questions about whole lists into a few gcd calls, and keep the lcm from overflowing. **Factorization** covers trial division done right, the formulas that turn a factorization into the count, the sum and the φ of the divisors, and Legendre's formula for the primes inside n!.

What is not here: answers "modulo 10^9 + 7" and fast power come in the next chapter, modular arithmetic and fast power. Möbius inversion, inclusion and exclusion over divisors and Miller–Rabin come in later stages.
