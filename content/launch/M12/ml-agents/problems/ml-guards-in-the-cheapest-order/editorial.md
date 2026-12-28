## Problem

**Order checks that may end early so that the average time is smallest, while every team keeps its own order.**

```text
Input           Output
1               5.800000 10000.000000
2
2 0
4 1
0.1000 0.5000
0.5000 0.8000
1 0
2
0.2000
0.9000
```

The two checks of team 1 belong together: as one block they stop 0.55 of the messages in 4.9 ms, better than 0.2 in 2 ms.

## Understand The Problem

- A check is paid only for messages that all earlier checks let pass.
- The attacks that get through do not depend on the order.
- `tight` forbids strangers between checks, nothing else.

> **Note:** For two neighbours, "1 first" is cheaper when $s_1 / c_1$ is larger than $s_2 / c_2$: the two times differ by $s_1 c_2 - s_2 c_1$, times those still going.

## Coming Up With The Solution

### Example 1: one loose team against one check

The team has (cost 5, stop 0.1) and then (1, 0.6); the other check is (2, 0.2). The ratios are 0.02, 0.6 and 0.1. The second is better than the first, so join them: cost 5 + 0.9 · 1 = 5.9, stop 0.64, ratio 0.108. The block goes first: 5.9 + 0.36 · 2 = 6.62. The other way costs 2 + 0.8 · 5.9 = 6.72.

**Why this example?** Looking only at the first check of the team, 0.02, would send the other one ahead.

### Brute force

Try every way to mix the teams. Two teams of 20 checks already have more than 100 billion orders.

### Optimal

Go through a team and keep a stack of blocks. While the new block's ratio is at least that of the block before it, join the two; in a tight team always join. The ratios inside a team then fall, so sorting all blocks by ratio keeps every team's order and is the best by the exchange above. Each check is joined once at most.

## Writing The Solution

Read the input, call `cheapest_round`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Adding the full costs in a block. The second check runs only when the first let the message pass.

**What should never be parted counts as one check.**
