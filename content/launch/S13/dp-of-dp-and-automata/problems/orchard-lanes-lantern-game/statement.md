An orchard has `r` lanes, and every lane has `n` stones in a line, numbered `1` to `n`. The owner puts one sign on every stone. There are `t` types of signs. A sign of type `i` names a set of **jumps**, which are numbers from `1` to `4`; the set may be empty.

When all signs are placed, Meera and Joy play a game. In each lane a lantern stands on stone `1`. They move in turns, and Meera goes first. In a move, a player picks one lane and moves its lantern from its stone `s` to stone `s + j`, where `j` is one of the jumps on the sign of stone `s`. The stone `s + j` must be in the lane, so `s + j ≤ n`. A player who cannot move any lantern loses.

Both see all the signs and play as well as possible.

**Count the ways to put signs on all `r · n` stones so that Meera wins**, modulo `1000000007`. Two ways are different if some stone has signs of different types, even if these two types name the same jumps.

Write the function `firstWins(n, r, types)` (in Python and C: `first_wins`) that returns this number.
