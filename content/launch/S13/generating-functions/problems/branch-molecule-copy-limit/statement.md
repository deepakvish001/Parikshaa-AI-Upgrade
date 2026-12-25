A chemist builds molecules from atoms of `c` elements. A molecule starts with one **head** atom. Every other atom hangs from exactly one atom, and no loops appear.

The atoms hanging from an atom have **no order**. Together with everything that hangs below it, each of them is a **branch** of that atom. Two branches are **equal** if their top atoms are of the same element and the same branches hang from them, each the same number of times.

A molecule falls apart if somewhere one atom has more than `k` branches that are all equal to each other. So every atom may have **at most `k` copies of the same branch**. The number of different branches is not limited.

**Count the different molecules with exactly `n` atoms that do not fall apart, modulo `998244353`.** Two molecules are different unless their heads are of the same element and the same branches hang from them, each the same number of times.

Write the function `countMolecules(n, c, k)` (in Python and C: `count_molecules`) that returns this number.
