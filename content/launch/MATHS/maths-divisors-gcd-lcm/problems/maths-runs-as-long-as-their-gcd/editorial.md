## Problem

**Count the runs of days whose gcd equals their number of days.**

```text
Input     Output
4         2
2 4 6 3
```

The runs (2, 4) and (4, 6) have gcd 2 and 2 days, so the answer is 2.

## Understand The Problem

- A run is a block of days in a row.
- The box size is the gcd of the block.
- We compare the box size with the number of days, not with any sold number.

> **Note:** A single day is matched only when its number is 1.

## Coming Up With The Solution

### Example 1: three days of 3

Take 3, 3, 3. Every run has gcd 3. Only a run of 3 days matches, and there is one such run. So the answer is 1.

**Why this example?** It shows that a large gcd alone is not enough; the length must be equal to it.

### Brute force

Start at every day, extend the run and keep the gcd. With 100000 days that is about 5 billion steps, too slow.

### Optimal

Fix the last day `r`. Going left, the gcd stays the same or becomes a proper divisor, so it takes about 30 different values at most. Each value covers one range of first days. Build these groups from the groups of day `r - 1`: take the gcd of each with `a[r]`, merge equal neighbours and add `a[r]` alone. For a group with gcd `g`, only the first day `r - g + 1` has the right length. Count it if that day lies in the range.

## Writing The Solution

Read the input, call `countRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-runs-as-long-as-their-gc-run]]

The time complexity is O(n · log V) and the extra space is O(log V).

Common mistake: when two groups merge, keeping the later first day. The merged group must keep the earliest one.

**Few different gcds per right end is what makes all blocks cheap.**
