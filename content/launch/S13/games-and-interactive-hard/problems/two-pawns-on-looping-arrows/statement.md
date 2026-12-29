**For every start of two pawns on a directed graph, decide who wins the game, and count the wins, losses and draws.** There are `n` spots and `m` arrows. A red and a blue pawn stand on spots. They may share a spot and never block each other.

Two players take turns. A turn moves **one** of the two pawns along one arrow leaving its spot. A player who cannot move any pawn loses. Arrows may form loops, so a game can go on forever; that is a draw. Each player wants to win, else draw.

There are `n · n` starts: a spot for the red pawn and one for the blue. **Count the starts the first player wins, the second player wins, and the draws**, with best play.

Write `countStarts(n, m, a, b)` (in Python and C: `count_starts`), where arrow `i` goes from `a[i]` to `b[i]`. It returns the three counts in this order.
