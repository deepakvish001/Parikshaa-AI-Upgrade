## Problem

**After each cable cut, count the machines that cannot reach machine 1.**

```text
Input     Output
4 4 4     0
1 2       1
2 3       2
3 1       3
3 4
2 4 1 3
```

With the 2-3 cable gone, the ring still joins 1, 2, 3 and 4. The next three cuts remove one machine each from the head office group.

## Understand The Problem

- Cuts are permanent and all are known from the start.
- Machines that were never joined count too.
- Two cables may join the same pair.

> **Note:** Since all cuts are given together, nothing forces you to answer them in order.

## Coming Up With The Solution

### Example 1: a chain of three machines

Cables `1-2` and `2-3`, cut `1` then `2`. Backwards: no cables, answer 2 (for the second cut). Add `2-3`: group of 1 is still alone, answer 2 (first cut). The output is 2, 2.

**Why this example?** The first cut already separates two machines together, so the group sizes are needed, not just single links.

### Brute force

After each cut, search from machine 1 again. 50000 cuts times 50000 cables is over 2 billion steps.

### Optimal

Joining groups is easy with union-find, splitting is not. So start with the cables that survive all cuts, then walk the cuts from last to first. Before adding cable `cut[k]` back, the network is exactly as after cut `k`: record `n - size` of the group of machine 1.

## Writing The Solution

Read the input, call `cutOff`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shop-network-cable-cuts-run]]

The time complexity is O((n + m) α(n)) and the extra space is O(n + m).

Common mistake: recording after adding the cable, which shifts every answer by one.

**When things are only removed, reverse time and only add.**
