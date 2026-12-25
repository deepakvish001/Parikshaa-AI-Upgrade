## Problem

**Count the non-empty powder sets in which every powder is used by at least two of the cards that fit inside the set.**

```text
Input       Output
5 3         2
3 5 6 1 1
```

Two cards equal to 1 make shelf {0} safe. The full shelf sees every card, and each powder has at least two users. Other shelves have some powder with only one user.

## Understand The Problem

- A card fits a shelf when its bits are a subset of the shelf's bits.
- Cards with equal numbers still count as two cards.
- The empty shelf is not counted.

> **Note:** The question is about the cards inside each set, so it is a question over all subsets.

## Coming Up With The Solution

### Example 1: three cards in a ring

Take cards 3, 6, 5 with three powders. The full shelf 7 sees all three, and powder 0 is in 3 and 5, powder 1 in 3 and 6, powder 2 in 6 and 5. So shelf 7 is safe. Shelf 3 sees only card 3, so it is not.

**Why this example?** No smaller shelf is safe, and the two users of a powder are different cards.

### Brute force

For each of the 2^m shelves, scan all cards and count the users of every powder. With half a million shelves and 100000 cards this is hopeless.

### Optimal

For each set keep two masks: powders used once or more, and twice or more. Start with the cards themselves. Then go bit by bit, as in a sum over subsets, and merge the set without the bit into the set with it. The new "twice" is either side's "twice", plus the powders in both sides' "once". The sum over subsets brings every card into a set exactly once, so no card is counted double. A set is safe when "twice" equals the set.

## Writing The Solution

Read the input, call `countShelves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:potter-powder-shelf-backup-rec-run]]

The time complexity is O(n + m · 2^m) and the extra space is O(2^m).

Common mistake: keeping only the OR of the cards, which checks one user instead of two.

**A subset DP can carry more than sums; any merge that joins disjoint groups works.**
