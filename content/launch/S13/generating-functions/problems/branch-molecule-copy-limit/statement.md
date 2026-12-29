**Count the different molecules with exactly `n` atoms in which no atom has more than `k` equal branches, modulo `998244353`.**

A molecule starts with one **head** atom. Every other atom hangs from exactly one atom, with no loops. Atoms are of `c` elements.

The atoms hanging from an atom have **no order**. Each of them, with everything below it, is a **branch** of that atom. Two branches are **equal** if their top atoms have the same element and the same branches hang from them, each the same number of times.

Every atom may have **at most `k` copies of the same branch**. The number of different branches is not limited.

Two molecules are different unless their heads have the same element and the same branches, each the same number of times.

Write `countMolecules(n, c, k)` (in Python and C: `count_molecules`) that returns this number.
