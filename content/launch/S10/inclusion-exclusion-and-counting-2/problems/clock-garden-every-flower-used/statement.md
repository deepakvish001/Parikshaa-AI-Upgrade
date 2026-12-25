A town garden is shaped like a clock: `n` flower beds in a circle, numbered `1` to `n`. Bed `n` is also a neighbour of bed `1`.

The gardener has `k` kinds of flowers. Every bed gets exactly one kind, and:

- two neighbouring beds never get the same kind;
- **each of the `k` kinds is used in at least one bed.**

**Count the ways to plant the garden,** modulo `1000000007`. The beds are numbered, so turning a plan around the clock gives a different plan unless every bed keeps its kind.

Write the function `countGardens(n, k)` (in Python and C: `count_gardens`) that returns this count.
