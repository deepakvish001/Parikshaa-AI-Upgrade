A toy maker puts red and blue beads on standing poles. Design `0` is a bare pole with no beads. Every design `i` from `1` to `n` is made from an earlier design `p_i`: the same beads from bottom to top, and **one more bead on top**, of colour `c_i`.

For a game, two **different design numbers** `i < j` are chosen, and one fresh pole of each design is put on the table. Rani and Bittu take turns. In her turn Rani picks a **red** bead on either pole and removes it together with all beads above it on that pole. In his turn Bittu does the same with a **blue** bead. A player who has no bead of their colour to pick loses.

Both play as well as possible. For each of the `n(n-1)/2` pairs one of these must be true:

- Rani wins, no matter who starts.
- The player who starts loses.
- Bittu wins, no matter who starts.

(It never happens that the player who starts wins in both cases.) **Count the pairs of each kind.**

Write the function `polePairs(n, parent, colour)` (in Python and C: `pole_pairs`) that returns the three counts.
