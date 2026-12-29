**A student is picked at random from roll numbers `L, L + 1, ..., R`. Find the probability that this student has exactly one of two duties**, as a fraction `p q` in lowest terms.

- Roll numbers divisible by `a` have **water duty**; those divisible by `b` have **gate duty**.
- Exactly one means water or gate, but **not both** and not none.
- The **lcm** (least common multiple) of `a` and `b` is the smallest positive number that both divide.

Write the function `oneDuty(L, R, a, b)` (in Python and C: `one_duty`) that returns `p` and `q`.
