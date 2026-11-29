A **series** is a sum or product of terms that follow a rule. The loop variable usually is the term number:

- 1 + 2 + … + n: `sum += i` (start at 0).
- 1 × 2 × … × n (called **n factorial**, written n!): `product *= i` (start at 1).
- 1² + 2² + … + n²: `sum += i * i`.

Example 3 computes 10! = 3628800 and 1² + … + 10² = 385. Factorials grow very fast: 13! already passes 2^31 − 1 and 20! is about 2.4·10^18, the most a `long long` / `long` can hold. Use 64 bits and check the limits.

When each term depends on the previous one, keep the term in its own variable and update it each round, as the dry run below does with a term that doubles. That is faster and safer than recomputing it from scratch.
