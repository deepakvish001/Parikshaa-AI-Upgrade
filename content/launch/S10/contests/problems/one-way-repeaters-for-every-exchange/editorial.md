## Problem

**For every tower as the exchange, find the fewest one-way repeaters that cover the tree.**

```text
Input   Output
5 1     2 1 2 1 2
1 2
2 3
3 4
4 5
```

In the line of 5 towers with reach 1, an exchange at tower 2 covers 1, 2 and 3, and one repeater finishes the job. At an end or in the middle, two repeaters are needed.

## Understand The Problem

- Coverage goes only away from the exchange, so the tree has parents and children.
- A repeater covers its own tower and `R` levels below it.
- The answer changes with the exchange, and all `n` answers are asked.

> **Note:** The exchange is free. It is not counted.

## Coming Up With The Solution

### Example 1: one long branch and one short branch

Let `R` = 2, with branches of length 3 and 1 under the exchange. The far end of the long branch waits. One link up it is 1 below, then 2 below, so a repeater goes there, at the first tower of that branch. The short branch is covered by the exchange. The answer is 1.

**Why this example?** It shows that the repeater is placed as high as it can still reach the deepest waiting tower.

### Brute force

Run the bottom-up pass again from every tower. That costs about 3.6 billion steps for 60000 towers.

### Optimal

Fix a root. For each tower keep `placed`, the repeaters in its subtree, and `first`, the distance to its deepest waiting tower. A child with `first = R` needs its own repeater: add one and pass no depth up. Otherwise it passes `first + 1`. Also keep `second`, the next largest passed depth. Then go from the root down. To move the exchange from `u` to a child, take away what the child gave: its count, and its depth, using `second` if the child gave `first`. The rest of `u` is now a child of the child, so feed it in by the same rule.

## Writing The Solution

Read the input, call `repeaterCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-way-repeaters-for-every-ex-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping only the largest depth, so the child's own branch comes back to it from above.

**When a tree answer is needed for every root, store enough to remove any one neighbour.**
