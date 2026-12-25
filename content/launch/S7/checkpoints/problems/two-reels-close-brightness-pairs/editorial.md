## Problem

**Pair frames of two reels without crossing so that the total score is largest.**

```text
Input         Output
4 3 2         6
10 20 30 40
11 29 41
```

With d equal to 2, frame 10 pairs with 11 for 2 points, 30 with 29 for 2 points and 40 with 41 for 2 points.

## Understand The Problem

- Pairs keep the order of both reels.
- A frame is used at most once.
- A closer pair is worth more.

> **Note:** Taking the most pairs is not always best, since one close pair can score more than two loose ones.

## Coming Up With The Solution

### Example 1: two frames against two

Take d equal to 3, reel A as 4, 8 and reel B as 6, 8. Pairing 4 with 6 scores 2 and then 8 with 8 scores 4, so the total is 6. Pairing only 8 with 8 would give 4.

**Why this example?** It shows that two pairs can be better than one perfect pair when they do not cross.

### Brute force

At each step either drop a frame of one reel or pair both, and try all choices. It grows exponentially.

### Optimal

Let best(i, j) be the best score using the first i frames of A and the first j of B. The last frames are handled in three ways: drop the A frame, drop the B frame, or pair them if close enough and add the score to best(i-1, j-1). Fill the table row by row. Only the previous row is needed, with one extra variable for the diagonal.

## Writing The Solution

Read the input, call `bestMatch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-reels-close-brightness-pai-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: reading the current row for the diagonal, which lets one frame pair twice.

**Ordered pairing of two lists is a table over two prefixes.**
