**For every start square, find the fewest chips with which Asha can surely move a pawn to square `n` in a bidding game.** There are `n` squares and `m` arrows between them. Bunty wants to stop her.

There are `t` chips. Asha holds some, Bunty holds all the others. In every round:

- Asha bids a whole number `b`, from `0` up to the chips she holds.
- Bunty may accept. Then Asha gives him `b` chips, and **Asha** moves the pawn along an arrow of her choice.
- Or Bunty names a **larger** whole number `c`, at most the chips he holds. Then he gives Asha `c` chips, and **Bunty** moves the pawn along an arrow of his choice.

Asha wins as soon as the pawn is on square `n`. She loses if the pawn is on another square with no outgoing arrow, or if the game goes on forever.

If she cannot be sure even with all `t` chips, that square's answer is `-1`.

Write `fewestChips(n, m, t, a, b)` (in Python and C: `fewest_chips`), where arrow `i` goes from `a[i]` to `b[i]`. It returns the `n` answers.
