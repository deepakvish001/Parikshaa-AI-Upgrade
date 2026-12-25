A practice bag has `n` cricket balls. `r` of them are **new** and the others are old. The coach makes `k` draws, one after another. In each draw, every ball that is now in the bag is **equally likely** to come out.

- An **old** ball is used for one throw and **put back** into the bag.
- A **new** ball is taken out for the match kit and is **not put back**. So the bag gets smaller.

**What is the chance that exactly `s` new balls are taken out in the `k` draws?**

The chance is a fraction `a/b`. Print it modulo `998244353`: that is the number `a × inverse(b)`, where `inverse(b)` is the number that gives `1` when multiplied by `b` modulo `998244353`. This prime is larger than every `b` met here, and `inverse(b)` equals `b` to the power `998244351`.

Write the function `newBallChance(n, r, k, s)` (in Python and C: `new_ball_chance`).
