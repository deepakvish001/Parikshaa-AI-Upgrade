## Problem

**Count the ways to fill the blocks so that every group is used once and in order.**

```text
Input    Output
*a*a     2
banana
```

In `banana` the last block `a` takes the last letter. The other `a` block can be at place 2 or 4, and the stars fill the gaps. Place 6 is taken, so there are 2 ways.

## Understand The Problem

- A way is the list of what every block holds.
- A star block may be empty.
- The answer is taken modulo `1000000007`.

> **Note:** Stars next to each other give many ways, because the cut between them can be anywhere.

## Coming Up With The Solution

### Example 1: a star pair

Take blocks `*?` and procession `xy`. The `?` must hold the last group `y`, and the star holds `x`, so there is 1 way. With `**?` the two stars share `x`, which gives 2 ways.

**Why this example?** Adding an empty-capable block changes the count even though the text is the same.

### Brute force

Try each length for each star and count the matches. Eight stars and 1000 groups already give far too many cases.

### Optimal

Let `row[j]` be the ways the blocks read so far take exactly the first `j` groups. A letter or `?` moves `row[j-1]` to `j` when it fits. A star may take from any earlier place, so the new row is the running sum of the old one. Each block costs one pass.

## Writing The Solution

Read the input, call `countSplits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:procession-rule-count-splits-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: keeping only yes or no, or adding the sum before the current cell is included.

**When a choice reaches back to every earlier cell, carry a running sum.**
