A hostel warden studies how students of a floor can be **arranged**. The students are all different. In one arrangement they are split into non-empty **gangs**, and every gang has some inner structure (who is friends with whom, who is the leader, and so on). The number of possible inner structures of a gang depends only on how many students it has, and every gang chooses its structure on its own.

The warden's register gives `g[m]`: the total number of arrangements of `m` students, for every `m` from 1 to `n`, taken modulo `998244353`. There is one arrangement of zero students.

**For every `m` from 1 to `n`, find how many arrangements of `m` students have exactly two gangs.** The two gangs have no names or order. Print every answer modulo `998244353`.

Write the function `twoGangs(n, g)` (in Python and C: `two_gangs`) that returns the `n` answers. `g[0]` is 1.
