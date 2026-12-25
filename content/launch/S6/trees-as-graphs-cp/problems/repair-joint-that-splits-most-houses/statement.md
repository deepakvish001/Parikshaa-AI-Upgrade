An underground intercom network has `n` joints and `n - 1` cables. Some joints are **homes** (`home[i] = 1`); the others are plain junctions (`home[i] = 0`). Any two homes can talk through the cables.

To repair a joint, it is switched off together with all cables touching it. A pair of homes is **separated** if neither of them is the switched-off joint, but they can no longer talk.

**Find the joint whose repair separates the most pairs of homes, and the number of pairs.** If several joints separate the same largest number, take the smallest joint number.

Write the function `worstJoint(n, home, u, v)` (in Python and C: `worst_joint`) that returns the joint and the number of pairs.
