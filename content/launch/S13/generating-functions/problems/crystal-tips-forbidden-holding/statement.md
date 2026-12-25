A crystal grows from one **seed** atom. Every other atom is attached to exactly one atom that was there before it, its **holder**. The atoms attached to the same holder stand side by side in a fixed order from left to right.

An atom that holds no other atom is a **tip**. Because of the chemistry, **no atom may hold exactly `r` atoms**. Any other number is allowed, also numbers larger than `r`.

All atoms look the same, and the time at which an atom came does not matter. Two crystals are the same if their seeds hold the same number of atoms, and the parts that grow from the first held atom are the same, the parts from the second are the same, and so on.

**For each question `n, k, r`, count the different crystals with exactly `n` atoms and exactly `k` tips, modulo `998244353`.** The seed counts as an atom, and a seed that stands alone is a tip.

Write the function `countCrystals(questions)` (in Python and C: `count_crystals`) that returns the answer to every question.
