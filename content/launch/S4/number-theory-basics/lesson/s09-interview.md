In interviews, number theory is usually 1 step inside a bigger problem: "count primes below n", "is this a power of a prime", "reduce the fraction", "the gcd of an array". The interviewer wants 3 things: that you know the sieve and why it starts at p · p, that you can say the cost of each tool (√n, N log log N, N ln N, log x per query), and that you handle overflow without being asked. In contests from rating 1000 to 1500 these tools are everywhere, often hidden behind a story. The constraints tell you which one: q ≤ 10^5 and x ≤ 10^6 says "sieve once"; x ≤ 10^12 with few numbers says "trial division to √x"; n ≤ 10^18 says "a formula, a gcd, or Legendre".

A good habit when you explain a maths solution: give the formula, check it on a small number by hand (360 is a good one: 24 divisors, σ = 1170, φ = 96), say the cost, and say the type of every value that can pass 2^31 − 1.

The 4 questions below are common. Read the question, answer it yourself, then compare.
