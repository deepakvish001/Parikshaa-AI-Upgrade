## Problem

**Build the title at the lowest cost from single letters and copies, forwards or backwards.**

```text
Input   Output
abcba   13
3 4
```

Three letters cost 9, and the last two letters are the reverse of ab, one copy for 4.

## Understand The Problem

- A copy costs `b` however long it is.
- The source must be completely pressed already.
- Both reading directions are allowed.

> **Note:** A copy of one letter is also a copy, and it helps when b is smaller than a.

## Coming Up With The Solution

### Example 1: a mirrored word

For abba with a = 5 and b = 3, press a and b for 10. Then ba is ab read backwards, one copy for 3. Total 13, while four letters cost 20.

**Why this example?** It shows that the backward reading finds copies that a forward search misses.

### Brute force

For every start and end, search the printed part for the block. That is about n cubed work for 3000 letters.

### Optimal

Let longest[i] be the longest block starting at i that can be copied there. It is at least longest[i − 1] − 1, so you can also grow it step by step. Every shorter block works too. The prefix cost never goes down when the prefix grows, so for each end you only need the earliest start that reaches it, or one more letter. A table of common endings, forwards and mirrored, gives all longest values in n squared time.

## Writing The Solution

Read the input, call `printCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:title-stamps-read-both-ways-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: letting a copy overlap the letters that it is pressing. The source must be complete before the step.

**When longer choices include all shorter ones, store only the longest reach of every start.**
