There are `n` villages joined by `m` two-way hill roads. The map may be in several pieces. Some villages have a clinic: the string `clinic` has `C` at position `i` if village `i` has one, and `.` if not.

When a village is **snowed in**, nobody can enter it or pass through it. A village is **risky** if snowing it in leaves two **other** clinic villages that could reach each other before, but cannot any more.

**Find all risky villages, in increasing order.** A risky village may or may not have a clinic itself.

Write the function `splittingVillages(n, clinic, roads)` (in Python and C: `splitting_villages`). Position `1` of the string is its first character.
