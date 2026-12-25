## Problem

**Count the first circles from which Asha can make every circle safe.**

```text
Input     Output
5         3
1 2 3 3
```

Circle 3 has two end circles, 4 and 5. If Asha starts at 1 or 2, Bharat takes 3 and threatens both ends. She can save only one. Starts 3, 4 and 5 stop this, so the answer is 3.

## Understand The Problem

- Asha needs a white pawn on every circle or beside it.
- `p_i < i`, so going from `n` down to `2` visits children before parents.
- An extra white pawn never hurts Asha.

> **Note:** The board ends full, but the fight is decided by threats on circles that are not safe yet.

## Coming Up With The Solution

### Example 1: five circles in a line

Asha starts at 2. Circles 1, 2 and 3 are safe. The rest is 3-4-5, where 4 and 5 are not safe. She pairs 4 with 5, and circle 3 may stay alone. When Bharat takes one of 4 and 5, she takes the other, and both are safe.

**Why this example?** It shows that a neighbour of the first pawn does not need a partner.

### Brute force

Try every order of moves and remember boards. There are about 3^n boards, fine for 10 circles only.

### Optimal

Put the first pawn on v and remove v. If every circle in a part has a partner beside it (the neighbour of v may stay alone), Asha answers inside the pair and wins. The pairing is also needed: if Bharat plays beside an end circle that is not safe, she must take that end, so this pair is forced; remove it and repeat, until two ends hang on one circle and she loses. So from the bottom up each part is full, short (only its top is alone) or broken. A top with no short child is short, with one it is full, with two it is broken; a broken child breaks it. Find the states downward and then upward through the parent. Circle v wins if no part around it is broken.

## Writing The Solution

Read the input, call `firstCircles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-pawn-near-every-circle-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: checking only for a circle with two ends. A long chain of forced answers can create such a circle later.

**On a tree, forced answers build the pairing from the leaves, and rerooting tests every first move.**
