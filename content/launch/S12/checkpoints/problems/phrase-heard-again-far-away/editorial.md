## Problem

**For each position and distance, find the longest piece from that position that also starts at least `d` places away.**

```text
Input    Output
abcabc   3
3        0
1 3      2
2 4
5 3
```

In `abcabc` the question (1, 3) finds position 4, which repeats `abc`. The question (2, 4) may use only position 6, which begins with another letter, so the answer is 0.

## Understand The Problem

- The copy may start before or after `i`, and may overlap the first piece.
- A larger length is harder: if `L` works, every shorter length works too.
- The distance changes from question to question.

> **Note:** The positions that share the first `L` letters with `i` form one block in sorted order of suffixes.

## Coming Up With The Solution

### Example 1: a near copy and a far copy

Take `aabaab` and position 4 with `d = 2`. Position 1 is 3 away and repeats `aab`, so the answer is 3. With `d = 4` no position is far enough to the left or to the right, so the answer is 0.

**Why this example?** It shows that the distance, not only the letters, decides the answer.

### Brute force

Try every far position and compare letters. It takes billions of steps when there are many questions.

### Optimal

Build the suffix array and the common prefix lengths of neighbours. Join neighbours from the largest common length down; each join is a tree node whose depth is that length. A node holds exactly the starts that agree on its first letters, so only its smallest and largest start are needed. Above a good node every node is good, so binary lifting finds the first one.

## Writing The Solution

Read the input, call `farEchoes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:phrase-heard-again-far-away-run]]

The time complexity is O((n log n + q) log n) and the extra space is O(n log n).

Common mistake: looking only at the neighbours in sorted order. They are the most similar suffixes but they may start too close.

**A limit on distance becomes a check on the smallest and largest start inside a tree of prefixes.**
