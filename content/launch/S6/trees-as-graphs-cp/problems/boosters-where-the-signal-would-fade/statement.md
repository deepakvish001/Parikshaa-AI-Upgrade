A buried cable network has `n` joints and `n - 1` cables. The exchange is at joint `1` and sends a signal outward. A signal can travel at most `reach` metres after it was last made strong, at the exchange or at a booster.

The company follows one fixed rule, going **outward from the exchange**. At a joint, look at the cables that lead farther away. If **any** of them would take the signal more than `reach` metres past its last strong point, install **one** booster at this joint. It makes the signal strong again for every cable leading farther from there. Travelling exactly `reach` metres is fine. No single cable is longer than `reach`.

**Count the boosters installed.**

Write the function `boosters(n, reach, u, v, w)` that returns this count.
