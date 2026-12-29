**For every atom `v`, count the different patterns of its line.** Atoms are numbered `1` to `n`; atom `1` is the seed, and every other `v` grew on `parent[v] < v`. Several atoms may grow on one. Atom `v` has a lowercase letter `type[v]`.

The **line** of `v` is the string of types from the seed to `v`, both included. A **pattern** is a non-empty string occurring in it as consecutive letters; equal strings at different places are one pattern.

Two children of one atom may have the same type; their lines are then equal strings.

Write `lineVarieties(n, parent, type)` (in Python and C: `line_varieties`) that returns the `n` counts in order.
