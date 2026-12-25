## Problem

**For each talk, find the total metres that all miners walk, while miners and tunnel lengths change.**

```text
Input    Output
4 6      20
1 1 2    16
3 2 4
1 3 1
2 2 10
1 4 2
3 2
1 4 -1
3 3
```

In the second talk only two miners are left, one in cave 3 and one in cave 4. The first walks 0 and the other 16.

## Understand The Problem

- `w` belongs to the tunnel above a cave.
- A changed tunnel changes the way of everybody below it.
- Answers can be near 10^15, so use 64 bits.

> **Note:** Tunnel lengths change, so distances stored in advance become wrong at once.

## Coming Up With The Solution

### Example 1: a line of three caves

Tunnels 2 and 3 metres join caves 1, 2, 3. There are 5 miners in cave 3 and 1 in cave 1. For a talk in cave 2: way(2) = 2, all ways = 5 × 5 + 0 = 25, shared ways = 5 × 2 = 10. So 6 × 2 + 25 - 2 × 10 = 17, and really 5 × 3 + 2 = 17.

**Why this example?** It has miners on both sides of the talk, so every part of the formula is used.

### Brute force

Climb from every cave with miners for every talk. With 50000 caves in a line and 40000 lines this is billions of steps.

### Optimal

With way(a) from cave 1, a walk is way(a) + way(v) - 2 × shared. For the shared part look at one heavy chain. A miner joins the chain at one place `j`, and he uses its tunnels up to `j`. For a block of the chain keep `men`, `metres` and `ways`, the metres of its miners inside the block. Two halves join as `ways1 + ways2 + metres1 × men2`. New miners change one leaf on every chain up to cave 1; a tunnel changes one leaf of one chain. For a talk, take the front of each chain up to the place of `v`, and add its length times the miners who join later.

## Writing The Solution

Read the input, call `totalWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:total-walk-while-tunnels-chang-run]]

The time complexity is 1.5 and the extra space is O(n).

Common mistake: updating the chain after a tunnel changes but not the sum of all ways. Its growth is the growth of that chain's root.

**When a sum of products changes from both sides, look for a merge rule that keeps all three numbers together.**
