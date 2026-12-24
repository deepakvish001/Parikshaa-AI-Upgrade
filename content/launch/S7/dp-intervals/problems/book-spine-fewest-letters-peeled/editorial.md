## Problem

**Find the fewest letters to remove so the rest reads the same both ways.**

```text
Input   Output
roro    1
```

In `roro` the first and last letters are `r` and `o`, so one of them must go. Dropping the last `o` leaves `ror`, which is mirrored. So the answer is 1.

## Understand The Problem

- Letters that stay keep their order.
- They do not have to be neighbours in the old row.
- A single letter is always mirrored.

> **Note:** Nothing may be added or moved, so a row of different letters keeps only one.

## Coming Up With The Solution

### Example 1: where the top letter is the wrong one to peel

Take `cabbad`. The ends are `c` and `d`. Peel both, one at a time, and `abba` is left, so 2 peels are enough. If you peeled letters only from the top whenever the ends differ, you would lose the good `abba` pair by pair.

**Why this example?** It shows that when the ends differ you must try both sides.

### Brute force

Choose which letters stay, in all 2 to the power n ways, and keep the longest mirrored choice. At 2000 letters this cannot finish.

### Optimal

Let `cost(i, j)` be the answer for the stretch from `i` to `j`. If the end letters are equal, both can stay and the answer is that of the inside. If they differ, one of the two ends must be peeled: take 1 plus the smaller of the two shorter stretches. Fill `i` from the bottom upward and `j` to the right, keeping one row and one saved inside value.

## Writing The Solution

Read the input, call `fewestPeeled`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:book-spine-fewest-letters-peel-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: peeling the same side every time the letters differ.

**When two ends disagree, branch on both and let the table remember the results.**
