## Problem

**Turn the counts c into the counts e with moves that bring two planks one bay closer each, using the fewest moves.**

```text
Input           Output
1               3 2
7               1 7 2
1 1 0 0 0 0 1   2 5 1
0 0 2 1 0 0 0
```

The planks sit in bays 1, 2, 7 and must end in 3, 3, 4: shifts +2, +1, −3, so three moves are needed.

## Understand The Problem

- A move never changes the number of planks or the sum of their bay numbers.
- The plank moving right must be left of the one moving left.
- A line groups moves of the same two planks.

> **Note:** The planks are alike, so we may decide which plank ends where.

## Coming Up With The Solution

### Example 1: four planks

Planks in 1, 2, 6, 7 with wanted bays 3, 4, 4, 5 have shifts +2, +2, −2, −2. The running sums 2, 4, 2, 0 stay at 0 or more. Join 6 with 1 for two moves and 7 with 2 for two moves.

**Why this example?** It shows the running sum and the queue.

### Brute force

Breadth first search over all arrangements of the planks; their number is huge.

### Optimal

Sort the planks and the wanted bays and match them in order. No plan can beat the sum of the positive shifts, since a move carries only one plank right. A move never spreads planks apart, so every prefix of the sorted planks must have a shift sum of at least 0, and the whole sum must be 0. These conditions are also enough: keep a queue of planks still going right, and give each leftward plank steps from the front. The right-goer is earlier in order, so it stays strictly to the left while both still need steps.

## Writing The Solution

Read the input, call `carryPlanks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:planks-carried-toward-each-oth-run]]

The time complexity is O(n + planks) and the extra space is O(n + planks).

Common mistake: checking only the two totals, which lets planks move apart.

**An invariant tells what stays; a direction of change tells which side is reachable.**
