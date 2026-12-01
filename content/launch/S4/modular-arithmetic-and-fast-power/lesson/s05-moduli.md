**Why 10^9+7?** There are 3 reasons, and all 3 matter.

1. **It is big enough.** Answers spread over about 10^9 values, so 2 different true answers rarely share a remainder, and a wrong program rarely matches by luck.
2. **It is small enough.** It is below 2^30, which is about 1.07 · 10^9. So a + b fits even in `int`, just: 2 · (10^9 + 6) = 2000000012, under 2147483647. And a · b is below 2^60, so it fits in `long long` with room for a few sums. A bigger modulus such as 10^12 + 39 would need mulmod for every product.
3. **It is prime.** That is what makes division possible. Every value from 1 to M − 1 has an inverse, and Fermat's little theorem gives it. A modulus like 10^9 = 2^9 · 5^9 breaks that: 2 has no inverse mod 10^9, since 2 · x is always even, and an even number is never 1 more than a multiple of an even modulus.

**998244353** is the other common one. It is also prime and below 2^30. It equals 119 · 2^23 + 1, so M − 1 has the factor 2^23. The number-theoretic transform, a fast way to multiply polynomials, needs exactly that. If you see 998244353, the problem may hide a convolution, but every rule of this chapter is the same. Some problems use 10^9 + 9, which is also prime.

**When m is something else.** A problem may give its own m, up to 10^18, or not prime. Then ask 2 questions. Does `a * b` fit? If m is above about 3 · 10^9, use mulmod. Do you need to divide? If m is not prime, Fermat does not apply, and the inverse may not even exist. A power a^b mod m works for any m ≥ 1.
