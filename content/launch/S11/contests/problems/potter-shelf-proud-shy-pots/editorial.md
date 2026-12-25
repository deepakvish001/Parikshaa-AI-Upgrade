## Problem

**Count the orders of n heights where proud pots are peaks and shy pots are dips.**

```text
Input   Output
5       72
SAAPA
```

In sample 1 the only rule that can fail is that pot 4 must not stand beside pot 5.

## Understand The Problem

- The mood is tied to a height, not to a place.
- A pot at an end has one neighbour only.
- The count is taken modulo 1000000007.

> **Note:** When a pot is added in height order, present neighbours are shorter and later ones are taller.

## Coming Up With The Solution

### Example 1: three easy and shy pots

Take moods SAA. Pot 1 goes first and may seal an end. Pot 2 may start a second block or stick to the first. Pot 3 finishes the row and seals what is open. All 6 orders are happy, since pot 1 is the shortest.

**Why this example?** It shows that easy pots allow every move.

### Brute force

Try all n! orders. Already 15 pots give more than a trillion orders.

### Optimal

Keep the number of blocks k and sealed ends w. A shy pot starts a new block, in k+1-w places, or a block sealing an end. A proud pot joins two neighbouring blocks in k-1 ways, or sticks to an open end and seals it. An easy pot can do all of these, and can also stick to one side of a block in 2k-w ways. The answer is one block with both ends sealed.

## Writing The Solution

Read the input, call `shelfRows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:potter-shelf-proud-shy-pots-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: forgetting that the two ends of the row behave differently from inner gaps.

**Insert from small to large and remember only the blocks.**
