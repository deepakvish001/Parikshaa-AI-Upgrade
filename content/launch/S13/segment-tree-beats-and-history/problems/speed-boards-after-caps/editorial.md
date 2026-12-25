## Problem

**Speed limits are capped and raised on ranges. Count the boards a driver sees between two parts.**

```text
Input         Output
4 1 6         4
60 80 60 40   2
1 1 4 70      2
3 1 4
1 1 3 50
3 1 4
2 1 1 5
3 1 3
```

The cap 70 lowers only the 80, and it stays the largest limit, so all 4 boards stay. The cap 50 makes three limits equal, and two boards vanish.

## Understand The Problem

- The answer is 1 plus the number of neighbours inside `l..r` that differ.
- The first board counts even if the part before `l` has the same limit.

> **Note:** Only comparisons matter here. The actual speeds are never printed.

## Coming Up With The Solution

### Example 1: one cap that is easy and one that is not

Take limits 20 90 90 50. The cap 60 gives 20 60 60 50: 60 is above 50, the order is the same, and there are still 2 changes. Now the cap 50 gives 20 50 50 50. It meets the second largest limit, two groups become one, and only 1 change is left.

**Why this example?** It shows the exact line between a cap that is a tag and a cap that has to go down.

### Brute force

Change and compare part by part. That is 400000 · 25000 = 10 billion steps.

### Optimal

Keep in each block the largest and the second largest limit, the two end limits, and the number of changes inside. A raise moves everything together. A cap above the second largest moves only the largest group, and the order of all limits stays the same, so `changes` stays too. Only the ends that equal the largest limit move with it. A cap at or below the second largest goes down. There at least two groups of the block become one, and that pays for the extra steps. To join two blocks, add 1 if the last limit of the left one differs from the first limit of the right one.

## Writing The Solution

Read the input, call `speedBoards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:speed-boards-after-caps-run]]

The time complexity is O((n + q log n) log n) amortized and the extra space is O(n).

Common mistake: allowing the tag when the cap equals the second largest limit. Then two groups are equal, but the old boards are still counted.

**If a tag keeps the order of a block, it keeps everything that is decided by comparisons.**
