## Problem

**Find the largest number of beads that can be used when each laboratory has a lane to every one below it.**

```text
Input      Output
4          7
1 1 2
10 0 0 0
1 3 4 3
2 1 0 0
```

Only laboratory 1 makes beads. It uses 1 itself, and its three lanes take 2 beads each. So 1 + 6 = 7 beads are used, and laboratory 2 has nothing extra to send on.

## Understand The Problem

- `lane_v` is a limit for each lower laboratory separately, not for all of them together.
- Beads may pass through a laboratory and go further down.
- Beads never go up.

> **Note:** The answer can pass `2^31`, and so can `lane_v · k`. Use 64 bits.

## Coming Up With The Solution

### Example 1: a head with two below

The head makes 5, needs 0 and has lane 2. Two laboratories below need 9 each and make nothing. With both on the second side the head pays 0 + 2 · 2 = 4, and they pay 0. If the head goes to the second side, it pays 5. The smallest cut is 4, and 4 beads are used.

**Why this example?** The price of the head depends only on the number of laboratories on the second side, not on which ones they are.

### Brute force

Build all lanes and run a flow. A path of 3000 laboratories has about 4.5 million lanes, too many to push flow on.

### Optimal

The largest flow equals the smallest cut. A laboratory on the first side pays `need_v + lane_v · k`, where `k` counts the second side below it. On the second side it pays `make_v`. Let `f[k]` be the smallest cost of a subtree with `k` on the second side. Join the children like a knapsack, then add `v`. All joins together cost O(n^2), because each pair of laboratories meets once.

## Writing The Solution

Read the input, call `mostBeads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:beads-sent-down-the-lab-tree-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: keeping only the cheapest cut of each subtree. A dearer one with a smaller `k` can save a lot in the lanes above.

**When the edges have a simple rule, compute the cut with a small state instead of the flow.**
