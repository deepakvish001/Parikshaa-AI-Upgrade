In a laboratory a crystal grows from one seed atom, and it branches while it grows. The atoms have the numbers `1` to `n`. Atom `1` is the seed. Every other atom `v` grew on one older atom `parent[v]`, and `parent[v] < v`. Several atoms may grow on the same atom. The type of atom `v` is a lowercase letter `type[v]`.

The **line** of atom `v` is the string of types on the way from the seed to `v`, with both ends included. The line of the seed has one letter.

A **pattern** of a line is a non-empty string that occurs in it as consecutive letters. Equal strings at different places are the same pattern.

**For every atom `v`, count the different patterns of its line.** Atoms outside the line do not matter. Two atoms that grew on the same atom may have the same type; then their lines are equal strings.

Write the function `lineVarieties(n, parent, type)` (in Python and C: `line_varieties`) that returns the `n` counts in the order of the atoms.
