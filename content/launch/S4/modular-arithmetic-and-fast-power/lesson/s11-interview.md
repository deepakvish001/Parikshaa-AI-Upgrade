In interviews, modular arithmetic is usually 1 step inside a counting or DP question: "return the count modulo 10^9+7". The interviewer checks 3 things. You take the mod at every step and say why each product fits in 64 bits. You handle subtraction with `+ MOD`. And you can write fast power from memory and explain why it is O(log b). A follow-up is common: "now divide by k", which is the inverse, or "n is up to 10^18", which is fast power or a matrix power.

In contests from rating 1100 to 1500 these tools are everywhere, often hidden behind a story. The constraints tell you which one. n ≤ 10^18 with a power in the answer says binary exponentiation. n ≤ 10^18 with a recurrence says a matrix power. "Print P/Q as P · Q^(−1)" says Fermat. Many C(n, r) queries say factorial tables. A modulus near 10^18 says mulmod.

A good habit when you explain: state the formula, check it on a tiny case by hand, give the cost, and name the largest product and why it fits.

The 4 questions below are common. Read each question, answer it yourself, then compare.
