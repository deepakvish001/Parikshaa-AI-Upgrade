The chess club paints `n` spots on the floor and `m` arrows between them. A red pawn and a blue pawn stand on spots. Both may stand on the same spot, and they never block each other.

Two players take turns. In a turn the player chooses **one** of the two pawns and moves it along one arrow that leaves its spot. The player who cannot move any pawn loses. Arrows may lead round in circles, so a game can go on forever. Then it is a draw. Each player wants to win, and if that is not possible, wants a draw.

There are `n · n` ways to place the two pawns at the start: a spot for the red one and a spot for the blue one. **Count for how many of them the first player wins, for how many the second player wins, and for how many the game is a draw**, if both play as well as possible.

Write the function `countStarts(n, m, a, b)` (in Python and C: `count_starts`), where arrow `i` goes from `a[i]` to `b[i]`. It returns the three counts in this order.
