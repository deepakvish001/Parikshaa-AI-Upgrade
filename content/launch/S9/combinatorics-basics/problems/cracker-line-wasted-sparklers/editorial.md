## Problem

**Add the waste of every line that can be made with exactly `r` bombs among the unknown packets.**

```text
Input   Output
4 1     7
1??0
```

There are 2 unknown packets and 1 is a bomb, so there are 2 lines: 1100 with waste 4 and 1010 with waste 3. The sum is 7.

## Understand The Problem

- A `?` is one unknown packet; a choice says which `r` of them are bombs.
- The waste counts pairs, with the bomb on the left.
- The number of choices is huge, so only the remainder is printed.

> **Note:** The `?` packets are not independent: exactly `r` of them are bombs.

## Coming Up With The Solution

### Example 1: one fixed bomb and two unknowns

Take the line `1??` with 1 bomb among the unknowns. The lines are 110 and 101. In 110 both bombs are before the sparkler, waste 2. In 101 only the first one is, waste 1. Sum 3.

**Why this example?** It has a fixed bomb with an unknown sparkler and also a pair of two unknowns.

### Brute force

Make every choice and count the pairs of each line. With thousands of unknown packets the number of choices has hundreds of digits.

### Optimal

Count by pairs, not by lines. For a pair `i < j`, position `i` must be a bomb and `j` a sparkler. Let `q` be the number of `?`. Both fixed: all `C(q, r)` choices. Only `i` unknown: `C(q-1, r-1)`. Only `j` unknown: `C(q-1, r)`. Both unknown: `C(q-2, r-1)`. Scan left to right, keep the number of fixed bombs and unknowns seen, and each `0` or `?` adds all its pairs at once.

## Writing The Solution

Read the input, call `totalWaste`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cracker-line-wasted-sparklers-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using the same coefficient for an unknown on the left and on the right.

**A sum over many cases is often easier as a sum over pairs of how many cases use each pair.**
