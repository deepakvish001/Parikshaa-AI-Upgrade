**For each question `n, k, r`, count the different crystals with exactly `n` atoms and exactly `k` tips, modulo `998244353`.**

A crystal grows from one **seed** atom. Every other atom is attached to exactly one earlier atom, its **holder**. Atoms on the same holder stand in a fixed order from left to right.

- A **tip** is an atom that holds no atom. A lone seed is a tip.
- **No atom may hold exactly `r` atoms.** Any other number is allowed, also larger than `r`.
- All atoms look the same, and arrival time does not matter. The seed counts as an atom.

Two crystals are the same if their seeds hold the same number of atoms, the parts growing from the first held atom are the same, those from the second are the same, and so on.

Write `countCrystals(questions)` (in Python and C: `count_crystals`) that returns every answer.
