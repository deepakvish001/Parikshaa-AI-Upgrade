## Problem

**Find the largest distance from a floor tile to its nearest guard, or -1 if a tile has no guard at all.**

```text
Input   Output
2 5     2
G...G
.##..
```

Guards stand at both ends of row 1. The middle tile of row 1 is 2 steps from either of them, and no floor tile needs more.

## Understand The Problem

- A guard tile is at distance 0.
- Each tile cares only about its closest guard.
- One floor tile out of reach makes the whole answer -1.

> **Note:** Guards can pass through each other's tiles.

## Coming Up With The Solution

### Example 1: a corridor with two guards

Take the corridor `G....G` of 6 tiles. From the left the waits are 1, 2, 3, 4, and from the right 4, 3, 2, 1. Taking the smaller value at each tile gives 1, 2, 2, 1, so the answer is 2.

**Why this example?** It shows the order of work: first the nearest guard for each tile, and only then the largest of those values.

### Brute force

Run a full search from each guard and keep the smallest value per tile. With thousands of guards on 100000 tiles this is hundreds of millions of steps.

### Optimal

Imagine one extra start that is next to every guard. So put all guards in the queue at the beginning, each with distance 0, and run one breadth first search. The queue hands out tiles in growing distance, so the first visit of a tile is already the best one. Then look at every floor tile: an unreached one means -1, otherwise take the largest distance.

## Writing The Solution

Read the input, call `worstWait`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tile-farthest-from-every-guard-run]]

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: forgetting the unreached tiles and printing the largest distance among the reached ones.

**Many sources need one queue, not many searches.**
