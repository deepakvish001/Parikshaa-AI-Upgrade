**On a tree of `n` circles, count the circles where Asha can put her first pawn and still win.**

The circles are joined by `n - 1` lines, with exactly one path between any two. Circles joined by a line are **neighbours**.

Asha has white pawns and Bharat has black ones. They take turns, Asha first. Each turn puts one pawn of the player's colour on an empty circle. Pawns never move and nobody may skip. The game ends when every circle has a pawn.

A circle is **safe** if it has a white pawn or at least one neighbour has one. Asha wins if every circle is safe at the end, otherwise Bharat wins. Both play as well as possible.

Write `firstCircles(n, parent)` (in Python and C: `first_circles`) that returns this count.
