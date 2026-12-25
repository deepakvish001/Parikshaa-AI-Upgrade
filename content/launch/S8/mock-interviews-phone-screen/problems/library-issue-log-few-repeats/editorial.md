## Problem

**Find the longest run of neighbouring entries with at most `k` repeats, and its first start.**

```text
Input         Output
6 1           4 1
4 7 4 9 7 9
```

In `4 7 4 9` only the second 4 is a repeat. Extending by 7 adds a second repeat, which `k = 1` does not allow. Every other run of 5 also has two repeats.

## Understand The Problem

- A run is a block of neighbouring entries, not a selection.
- A book seen `c` times in a run gives `c - 1` repeats.
- The `k` repeats are shared by all books together.

> **Note:** Removing an entry never adds a repeat, so every part of a good run is good.

## Coming Up With The Solution

### Example 1: a log where the start must jump

Take `k = 0` and the log 8, 6, 6, 2. The run grows to 8 6. The next 6 is a repeat, so entries leave from the left: first 8, which changes nothing, then the old 6. The run is now 6, and then 6 2. The longest length is 2, first at position 1.

**Why this example?** It shows that dropping one entry may not be enough.

### Brute force

From each position walk right and count repeats until there are more than `k`. When `k` is large, every walk reaches the end, about 5 billion steps in all.

### Optimal

Because parts of a good run are good, the best start only moves right as the end moves right. Keep an array with the count of each book inside the window and one total of repeats. A new entry adds a repeat if its book is already inside. While the total is above `k`, remove the left entry; it lowers the total only if another copy stays. Both ends move at most `n` times.

## Writing The Solution

Read the input, call `longestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:library-issue-log-few-repeats-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: allowing each book `k` repeats of its own. The limit is one shared total.

**When every part of a good block is good, slide a window over it.**
