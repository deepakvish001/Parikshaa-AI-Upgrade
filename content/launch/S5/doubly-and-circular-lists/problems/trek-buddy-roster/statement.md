Class 9 is going on a trek. Rao sir keeps the roster as a chain of cards: each card `p` has the student's tent number `val[p]`, an arrow `next[p]` to the next card, and a **buddy arrow** `buddy[p]` to the card of that student's trek buddy (`0` means none). The chain starts at card `h` and passes every card once. A buddy arrow can point at any card, even the card itself.

The class splits into two groups, so Rao sir makes a **deep copy** of the roster for the second group. The copy has brand new cards with ids `n + 1` to `2n`, numbered **in list order**: the copy of the first card of the chain (card `h`) is `n + 1`, the copy of the second card is `n + 2`, and so on. Every arrow of the copy points at a card of the copy, in the same place where the original arrow points in the original.

After the copy, the two groups edit and read their own rosters. Each operation names a card `x` between `1` and `2n`:

- `val x`, `bud x`, `nxt x`: print the tent number of card `x`, the id of its buddy, or the id of its next card (`0` for none);
- `setval x v`: card `x` gets the tent number `v`;
- `setbud x y`: card `x` gets the buddy `y` (`0` for none; any id from `0` to `2n`).

**Print the answer to every `val`, `bud` and `nxt`.** A change to one card never changes any other card.

Write a function `copyRoster(n, h, val, next, buddy)` (in Python and C: `copy_roster`) that fills cards `n + 1` to `2n`. The input gives the chain as arrays; you may build real nodes or work on the arrays.

> **Note:** A copy whose buddy arrows still point at the original cards, or whose cards are the original cards under new names, is not a deep copy. The operations after the copy are there to catch both.
