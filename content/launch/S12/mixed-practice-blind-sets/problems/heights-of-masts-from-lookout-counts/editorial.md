## Problem

**Rebuild mast heights from the visibility counts, keeping the tallest mast as low as possible.**

```text
Input       Output
5           1 1 2 1 2
2 1 2 1 0
```

The counts 2 1 2 1 0 force mast 3 to hide masts 4 and 5 from the boats on its left, and height 2 is needed.

## Understand The Problem

- `v[i]` counts the visible masts to the right of boat `i`.
- A mast hides the ones behind it that are not taller than it.
- A report can be at most 1 more than the report of the next boat, and only the last one is 0.

> **Note:** The counts fix the order between heights, not the heights themselves. That is why we can choose them as low as possible.

## Coming Up With The Solution

### Example 1: falling masts

Take reports 3 2 1 0. No mast hides another, since each count grows by one going left. So the heights must rise from left to right: the fourth mast is above the third, which is above the second. Mast 1 is free. The answer is 1 1 2 3.

**Why this example?** It shows that a long pile forces heights to rise one by one.

### Brute force

Try all height lists, which is n to the power n and useless beyond a few boats.

### Optimal

Go from right to left and keep the pile of visible masts, nearest on top. Its heights rise from top to bottom. Its size after adding mast i is v of boat i-1, so the number popped is known. Popped masts must be no taller than mast i. The mast left under a popped mast must be strictly taller than it. Give each mast the lowest height that obeys this, and raise the mast below at the moment of popping, when the popped height is final. At the end pop the rest the same way.

## Writing The Solution

Read the input, call `mastHeights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:heights-of-masts-from-lookout-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: raising the lower mast when the new one arrives. The new mast may still grow afterwards.

**When counts describe a stack, they also describe every pop, and then each height follows.**
