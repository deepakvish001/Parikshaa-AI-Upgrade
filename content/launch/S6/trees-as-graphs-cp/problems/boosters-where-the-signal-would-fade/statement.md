Follow a fixed rule to place boosters going outward from the exchange, and count them.

- There are `n` joints and `n - 1` cables. The exchange is at joint `1`.
- A signal can travel at most `reach` metres after it was last made strong, at the exchange or at a booster.
- At a joint, look at the cables leading farther away. If **any** of them would take the signal more than `reach` metres past its last strong point, install **one** booster at this joint.
- It makes the signal strong again for every cable leading farther from there.
- Travelling exactly `reach` metres is fine. No single cable is longer than `reach`.

**Return the number of boosters.**

Write the function `boosters(n, reach, u, v, w)` that returns this count.
