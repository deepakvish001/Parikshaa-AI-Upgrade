Count the ways to colour a circle of `n` flower beds with all `k` kinds of flowers.

The beds are numbered `1` to `n`, and bed `n` is also a neighbour of bed `1`. Every bed gets exactly one kind, and:

- two neighbouring beds never get the same kind;
- **each of the `k` kinds is used in at least one bed.**

**Return the number of ways,** modulo `1000000007`. The beds are numbered, so turning a plan around the circle gives a different plan unless every bed keeps its kind.

Write the function `countGardens(n, k)` (in Python and C: `count_gardens`).
