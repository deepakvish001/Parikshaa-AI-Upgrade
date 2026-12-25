The chess club has drawn `n` circles on the floor and joined them with `n - 1` lines, so that you can walk from any circle to any other in exactly one way. Two circles joined by a line are **neighbours**.

Asha has white pawns and Bharat has black pawns. They take turns, and Asha goes first. In one turn a player puts one pawn of their own colour on an empty circle. Pawns never move and nobody may skip a turn. The game ends when every circle has a pawn.

A circle is **safe** if it has a white pawn or at least one of its neighbours has a white pawn. Asha wins if every circle is safe at the end. Otherwise Bharat wins.

Both play as well as possible. **Count the circles where Asha can put her first pawn and still win.**

Write the function `firstCircles(n, parent)` (in Python and C: `first_circles`) that returns this count.
