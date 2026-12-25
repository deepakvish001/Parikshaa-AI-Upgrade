At the chess club, `n` squares are drawn on the floor, with `m` arrows between them. One pawn stands on a square. Asha wants it to reach square `n`. Bunty wants to stop her.

There are `t` chips in the club. Asha holds some of them and Bunty holds all the others. In every round:

- Asha says a bid `b` aloud. It is a whole number from `0` up to the number of chips she holds.
- Bunty may accept. Then Asha gives him `b` chips, and **Asha** moves the pawn along an arrow of her choice.
- Or Bunty says a **larger** whole number `c`, at most the number of chips he holds. Then he gives Asha `c` chips, and **Bunty** moves the pawn along an arrow of his choice.

Asha wins as soon as the pawn is on square `n`. If the pawn is on another square with no arrow going out, she has lost. If the game goes on forever, she has lost too.

**For every square, find the smallest number of chips with which Asha can surely win when the pawn starts there.** If she cannot be sure even with all `t` chips, the answer for that square is `-1`.

Write the function `fewestChips(n, m, t, a, b)` (in Python and C: `fewest_chips`), where arrow `i` goes from `a[i]` to `b[i]`. It returns the `n` answers.
