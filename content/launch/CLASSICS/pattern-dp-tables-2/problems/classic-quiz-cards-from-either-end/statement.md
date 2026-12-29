Take numbers from either end of a row, multiply each by the turn's multiplier, and make the total as large as possible. There are `n` cards in a row, and a number on a card can be negative. You get `m` turns, and turn `i` has its own multiplier `mult[i]`.

In each turn you pick up **the leftmost or the rightmost card** that is still left. You score the number on that card times the multiplier of this turn. The card is then removed.

**Find the largest total score after exactly `m` turns.** The turns happen in the order given. Cards you never pick count for nothing.

Write the function `bestScore(cards, mult)` (in Python and C: `best_score`) that returns this total.
