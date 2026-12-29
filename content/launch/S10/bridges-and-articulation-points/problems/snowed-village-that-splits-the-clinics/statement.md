Find every village whose closing separates two other clinic villages.

- There are `n` villages and `m` two-way roads. The map may be in several pieces.
- The string `clinic` has `C` at position `i` if village `i` has a clinic, else `.`.
- A **snowed in** village cannot be entered or passed through.
- A village is **risky** if closing it leaves two **other** clinic villages, which could reach each other before, unable to now. It may or may not have a clinic itself.

**List all risky villages in increasing order.**

Write the function `splittingVillages(n, clinic, roads)` (in Python and C: `splitting_villages`). Position `1` of the string is its first character.
