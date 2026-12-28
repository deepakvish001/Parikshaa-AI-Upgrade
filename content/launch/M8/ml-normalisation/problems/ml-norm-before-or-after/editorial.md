## Problem

**Run one stack of blocks with the levelling before each branch and after each addition, and measure how much of the input arrives.**

```text
Input            Output
2                0.29770058 0.18566333 0.89310175 1.09571746 0.55698999 1.29964331
1 2 1 1 0.01     0.39999780 0.33331667 0.99999200 0.99995000
3.0 1.0          1.33319262 1.33321482 -0.99991113 -0.99991111
1.0
0.0
0.0 2.0
2 1 1 2 0.0001
2.0
-1.0
1.0
0.5
-1.0
0.25
```

"After" adds (0, 6) to (3, 1) and divides (3, 7) by its size 5.386, so the share is 0.186. "Before" adds only 2.68, as the branch saw a levelled row, and keeps more.

## Understand The Problem

- Each row has its own size; rows never mix.
- "Before" has one extra levelling after the last block.
- The share counts only the levellings on the road.

> **Note:** The same road carries gradients back. That is why deep stacks with the norm on the road need a careful warm-up of the learning rate, and those with the norm in the branch mostly do not.

## Coming Up With The Solution

### Example 1: a road with four blocks

Suppose every branch adds something of size 1 at a right angle to the road, and the row starts at size 1. "After": each sum has size 1.414, so the share after 4 blocks is 1 / 4 = 0.25. "Before": the road grows to size 2.236 and the share is 1 / 2.236 = 0.447.

**Why this example?** It has round numbers and shows a product against a slow root.

### Brute force

Push each row through each block number by number. Right, but with 2000 rows and 12 blocks that is tens of millions of slow steps.

### Optimal

A table of rows passes a block with two matrix products. Keep two tables and one array of shares. Level inside the branch for the first table, and after the sum for the second, dividing the shares by the sizes found there.

## Writing The Solution

Read the input, call `run_both`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · L · d · h) and the extra space is O(n · d).

Common mistake: Forgetting the last levelling of "before", or putting the sizes from inside its branches into the share.

**What sits on the road touches the input at every block; what sits in the branch does not.**
