## Problem

**Find the fewest piles, filled in arrival order, in which heights never rise.**

```text
Input       Output
5           3
3 5 4 6 2
```

Books 3, 4 and 6 arrive in this order, each taller than the one before, so at least 3 piles are needed. The piles (3, 2), (5, 4), (6) show 3 are enough.

## Understand The Problem

- `h[i]` is the height of the `i`-th book to arrive.
- Each pile is a part of the sequence that never rises.
- An equal height may be placed on top.

> **Note:** Two books where the later one is taller can never be in the same pile.

## Coming Up With The Solution

### Example 1: choosing the right pile

Take 2, 9, 1, 5. The 2 opens a pile and the 9 opens another. The 1 can go on either; put it on the 2, the smaller top. Then 5 fits on the 9. Two piles. Had the 1 gone on the 9, the 5 would need a third pile.

**Why this example?** It shows why the smallest top that fits is the right one.

### Brute force

Try every allowed pile and a new pile for each book. The number of ways explodes, so it only works for about a dozen books.

### Optimal

Put each book on the smallest top that is not shorter than it; open a pile only if there is none. The tops stay sorted, so binary search finds the place. Why is this the fewest? Every new pile starts a chain of strictly rising books, one from each earlier pile. Those books all need different piles, so no plan can do better. The count equals the longest strictly rising subsequence.

## Writing The Solution

Read the input, call `minPiles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-fewest-never-rising-pi-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: treating equal heights as rising, which opens a pile that is not needed.

**A cover by never-rising chains is as small as the longest rising chain.**
