## Problem

**Repair the word chances of a message sorter so that short messages go to the right box.**

```text
Input       Output
1           0 -1.791759
2 4 2 2 1   0 -0.693147
1 1 0 0
0 2 5 3
0 1
0 1 0 0
0 0 0 0
```

The list has 4 words and box 0 holds 2, so its total is 2 + 4 = 6 and word 1 has chance 2/6. Box 1 holds 10 words, total 14, chance 3/14. Box 0 wins with -1.79.

## Understand The Problem

- `counts` has one row per message and one column per word of the list.
- A word that a box never saw still gets `alpha`.
- Scores within `1e-9` are a tie and the smallest box number wins.

> **Note:** The labels alone can hide this fault. If all boxes hold about the same number of words, every score is too high by nearly the same amount and the order stays right.

## Coming Up With The Solution

### Example 1: two boxes, one tiny

List of 5 words, alpha 1. A box with words a, a, b has total 3 + 5 = 8. The chances are 3/8, 2/8, 1/8, 1/8, 1/8, and they add up to 1. With 3 + 1 = 4 below they would add up to 2.

**Why this example?** Adding a row up takes seconds and points straight at the broken line.

### Brute force

Build the upper parts of all fractions of a box, add them up, and divide each by that sum. It cannot be wrong, because the sum is made from what is there.

### Optimal

The upper parts of one box are its counts plus one `alpha` for each of the `V` words. Their sum is `total + alpha * V`. The program added only one `alpha`. The error is largest where `total` is small, so small boxes looked too likely, and each word of a message repeats the error.

## Writing The Solution

Read the input, call `sort_messages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m · K) · V) and the extra space is O(K · V).

Common mistake: Using the number of words the box has seen, or the number of boxes, in place of the length of the word list.

**Whenever you build chances, add them up once: the sum must be 1.**
