At the school quiz, `n` cards lie in a row on the table. Each card has a number on it, and the number can be negative. Your house gets `m` turns, and turn `i` has its own multiplier `mult[i]`.

In each turn you pick up **the leftmost or the rightmost card** that is still on the table. You score the number on that card times the multiplier of this turn. The card is then removed.

**Find the largest total score after exactly `m` turns.** The turns happen in the order given. Cards you never pick count for nothing.

Write the function `bestScore(cards, mult)` (in Python and C: `best_score`) that returns this total.
