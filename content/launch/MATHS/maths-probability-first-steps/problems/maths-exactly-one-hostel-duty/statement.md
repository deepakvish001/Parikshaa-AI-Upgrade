A hostel block has the roll numbers `L, L + 1, ..., R`. Every student whose roll number is divisible by `a` has **water duty**. Every student whose roll number is divisible by `b` has **gate duty**.

The warden calls one student of the block at random; each has the same chance.

**Find the probability that this student has exactly one of the two duties:** water or gate, but **not both** and not none. Give it as a fraction `p q` in lowest terms.

The **lcm** (least common multiple) of `a` and `b` is the smallest positive number that both divide.

Write the function `oneDuty(L, R, a, b)` (in Python and C: `one_duty`) that returns `p` and `q`.
