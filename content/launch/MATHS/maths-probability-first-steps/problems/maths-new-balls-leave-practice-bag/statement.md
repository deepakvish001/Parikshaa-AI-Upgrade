A bag has `n` balls: `r` **new**, the others old. You make `k` draws, every ball now in the bag being **equally likely** each time.

- An **old** ball is **put back**.
- A **new** ball is **not put back**, so the bag gets smaller.

**What is the chance that exactly `s` new balls are taken out in the `k` draws?**

The chance is a fraction `a/b`. Print it modulo `998244353`: that is `a × inverse(b)`, where `inverse(b)` gives `1` when multiplied by `b` modulo `998244353`. This prime is larger than every `b` met here, and `inverse(b)` equals `b` to the power `998244351`.

Write the function `newBallChance(n, r, k, s)` (in Python and C: `new_ball_chance`).
