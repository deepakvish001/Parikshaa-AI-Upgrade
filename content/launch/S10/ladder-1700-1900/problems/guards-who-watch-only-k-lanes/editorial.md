## Problem

**Give every lane to one of its two ends, so that no junction gets more than `K`, and the junctions used cost the least.**

```text
Input       Output
5 2         9
5 9 9 4 7
1 1 1 4
```

With `K = 2`, junction 1 takes two of its three lanes and junction 4 takes the third together with its own child lane.

## Understand The Problem

- A junction is paid once if it watches at least one lane.
- A guard watches at most `K` lanes, counting the lane to the parent.
- The tree shape allows a decision from the leaves upwards.

> **Note:** Without the limit `K` this is the usual cheapest cover of the edges; the limit forces a choice of which children to take.

## Coming Up With The Solution

### Example 1: a star with three leaves

Gate cost 6, leaves 4, 9 and 2, with `K = 2`. Leaves alone cost 15. A guard at the gate takes the two most expensive leaves, 9 and 4, and leaf 2 keeps its own lane: 6 + 2 = 8.

**Why this example?** The gate should take over the children whose own guards cost the most.

### Brute force

Try both ends for every lane. It costs `2^(n−1)` choices.

### Optimal

For each junction `v` compute `free[v]`, the cost of its subtree when the lane above is watched from above, and `held[v]`, when `v` watches it. Start with every child watching its own lane: the sum of `held[child]`. Taking a child lane at `v` saves `held[child] − free[child]`. So with a guard at `v`, subtract the largest savings: up to `K` for `free`, up to `K − 1` for `held`, and add `c[v]`. For `free`, also compare with no guard. Process junctions from `n` down to 1, since parents have smaller numbers. The answer is `free[1]`.

## Writing The Solution

Read the input, call `minGuardCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:guards-who-watch-only-k-lanes-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: giving the guard all `K` places for children while he also watches the lane to the parent.

**When each node may take a limited number of children, take the ones with the largest gains.**
