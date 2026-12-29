Tree ka wo joint batao jise hatane se sabse zyada ghar-pairs alag ho jaate hain.

- `n` joints aur `n - 1` cables hain. Kuch joints **ghar** hain (`home[i] = 1`), baaki junctions (`home[i] = 0`).
- Joint apni saari cables ke saath band hota hai.
- Do ghar ka pair **alag** hai agar dono me se koi wo joint nahi, par ab baat nahi kar sakte.

**Joint aur alag hue pairs ki ginti lautao.** Kai joints same sabse badi ginti den to sabse chhota number lo.

Function `worstJoint(n, home, u, v)` likho (Python aur C me: `worst_joint`) jo joint aur pairs ki ginti lautaye.
