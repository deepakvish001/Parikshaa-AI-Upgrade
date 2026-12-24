## Problem

**Count the ways to cover the wall with flags and lamp strings that never touch each other.**

```text
Input   Output
5 2     6
```

For 5 metres and strings of 2, there is 1 wall with no string, 4 walls with one string, and 1 wall with two strings (SFS).

## Understand The Problem

- `n` is the wall length and `L` is the length of one lamp string.
- A flag always covers 1 metre.
- The order along the wall matters.

> **Note:** The answer is taken modulo 1000000007. Reduce after every addition.

## Coming Up With The Solution

### Example 1: strings of 3 metres

Take n = 7 and L = 3. The counts for 1 and 2 metres are 1. For 3 it is 2. For 4 it is 2 + 1 = 3. For 5 it is 3 + 1 = 4, for 6 it is 4 + 1 = 5, and for 7 it is 5 + 2 = 7.

**Why this example?** With L = 3 you can see clearly which earlier value is reused and why it is four places back.

### Brute force

Try both pieces at every position from the left and count complete walls. The number of walls grows exponentially, so this cannot reach 100000 metres.

### Optimal

Let `ways[i]` be the answer for a wall of `i` metres. Look at its last piece. If it is a flag, the first `i - 1` metres can be any valid wall. If it is a lamp string, the piece before it must be a flag, unless the string is the whole wall. So we add 1 when `i == L`, and `ways[i - L - 1]` when `i > L`. Every value uses two earlier values, so one loop is enough.

## Writing The Solution

Read the input, call `countWalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wall-lamp-strings-and-flags-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `ways[i - L]` for the string ending. That allows two strings side by side.

**A rule between neighbours can often be built into the last block: take the block together with the separator before it.**
