**For every pair of pole designs, decide who wins a bead-cutting game, and count the pairs of each kind.**

Design `0` is a bare pole. Every design `i` from `1` to `n` is an earlier design `p_i` with **one more bead on top**, of colour `c_i` (red or blue).

A game uses one pole each of two **different design numbers** `i < j`. Rani and Bittu take turns. Rani picks a **red** bead on either pole and removes it with all beads above it. Bittu does the same with a **blue** bead. A player with no bead of their colour loses. Both play as well as possible.

Each of the `n(n-1)/2` pairs is one of:

- Rani wins, whoever starts.
- The player who starts loses.
- Bittu wins, whoever starts.

(The starter never wins in both cases.)

Write `polePairs(n, parent, colour)` (in Python and C: `pole_pairs`) that returns the three counts.
