## Problem

**Count how many leaves fall into each pair of truth and guess.**

```text
Input               Output
1                   4 1
9                   2 2
1 0 1 0 0 1 0 0 1
1 0 0 0 1 1 0 0 0
```

Of five healthy leaves the app calls four healthy and one sick, so the first row is 4 1. Of four sick leaves it misses two and catches two, so the second row is 2 2.

## Understand The Problem

- The row number is the truth and the column number is the guess.
- The four counts always add up to `n`, because every leaf falls into exactly one box.
- An empty box is a real answer: it holds 0.

> **Note:** The two kinds of mistake are not equal. A false alarm wastes some spray. A missed sick leaf can spread the disease over the field.

## Coming Up With The Solution

### Example 1: a tray of six leaves

Truth is 0 1 1 0 1 0 and guess is 0 1 0 1 1 0. Leaves 1 and 6 are healthy and called healthy: 2. Leaf 4 is a false alarm: 1. Leaf 3 is missed: 1. Leaves 2 and 5 are caught: 2. The rows are 2 1 and 1 2, and the total is 6.

**Why this example?** Every box gets at least one leaf, so you can see where each kind goes.

### Brute force

Walk over the leaves with a loop and add 1 to the right box. This is correct, but a Python loop takes one slow step for every leaf.

### Optimal

Ask one question for all leaves at once. The mask `truth == 1` marks the sick leaves and `guess == 0` marks those called healthy. Joined with `&`, they mark the missed leaves, and the sum counts them. The same is done for the other three pairs, and the four sums go into a 2 by 2 array.

## Writing The Solution

Read the input, call `leaf_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Swapping rows and columns. The diagonal stays right, so the table looks fine, but misses and false alarms change places.

**One mask for the truth, one for the guess, join them, then count.**
