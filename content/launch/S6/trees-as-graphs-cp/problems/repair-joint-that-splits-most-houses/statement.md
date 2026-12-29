Find the joint of a tree whose removal separates the most pairs of homes.

- There are `n` joints and `n - 1` cables. Some joints are **homes** (`home[i] = 1`); others are plain junctions (`home[i] = 0`).
- A joint is switched off together with all cables touching it.
- A pair of homes is **separated** if neither of them is that joint, but they can no longer talk.

**Return the joint and the number of separated pairs.** If several joints separate the same largest number, take the smallest joint number.

Write the function `worstJoint(n, home, u, v)` (in Python and C: `worst_joint`) that returns the joint and the number of pairs.
