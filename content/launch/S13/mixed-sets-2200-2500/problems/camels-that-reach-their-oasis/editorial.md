## Problem

**Choose how many camels of each caravan go so that every oasis has enough water and the total is largest.**

```text
Input     Output
4 4       6
1 2 2
3 4 3 2
3 1 3
4 2 2
2 2 1
1 1 2
```

Oases 3 and 4 have enough water. At oasis 2 there are 6 camels for 4 places. The caravan from oasis 3 also needs water at oasis 1, so it gives up 2 camels. Then oasis 1 gets 1 + 2 = 3 camels, which fits. 6 camels go.

## Understand The Problem

- A trip is a piece of the road to oasis 1, both ends included.
- `c_v` limits the camels of all caravans together.
- A caravan may be cut to any size, even 0.

> **Note:** The hour does not matter, only the sum at each oasis.

## Coming Up With The Solution

### Example 1: far or long

A line of 5 oases, oasis 4 has water for 2, the others for 9. Caravan A goes from 5 to 4 with 2 camels, B from 4 to 1 with 2 camels. At oasis 4 there are 4 camels. B still goes on, so B stays home and 2 camels go.

**Why this example?** Both groups are equal in size, so only the road ahead decides.

### Brute force

Trying all sizes means (g + 1)^m choices. With 30000 caravans that never ends.

### Optimal

Go from the last oasis to oasis 1. At oasis v all earlier limits hold already. Every caravan here follows the same road until it stops. If a best plan keeps a camel that goes farther and drops one that stops sooner, swap them: every oasis ahead gets the same or less. So always drop from the farthest stop. Keep the caravans of a branch in a heap by the depth of the stop, and push the smaller heap into the larger. Caravans that have stopped lie at the bottom and are never touched.

## Writing The Solution

Read the input, call `mostCamels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:camels-that-reach-their-oasis-run]]

The time complexity is O(n + m log^2 m) and the extra space is O(n + m).

Common mistake: comparing whole trips. The road already done costs nothing more.

**When all choices share the road ahead, give up the one that needs the most of it.**
