**Count the ways to put signs on all `r · n` stones so that Meera wins**, modulo `1000000007`.

- There are `r` lanes, each with `n` stones in a line, numbered `1` to `n`. Every stone gets one sign.
- There are `t` types of signs. A sign of type `i` names a set of **jumps**, numbers from `1` to `4`; the set may be empty.
- In each lane a lantern stands on stone `1`. Meera and Joy move in turns, Meera first.
- In a move, a player picks one lane and moves its lantern from stone `s` to stone `s + j`, where `j` is a jump on the sign of stone `s`. It must stay in the lane: `s + j ≤ n`.
- A player who cannot move any lantern loses. Both see all signs and play as well as possible.
- Two ways are different if some stone has signs of different types, even if these two types name the same jumps.

Write the function `firstWins(n, r, types)` (in Python and C: `first_wins`) that returns this number.
