## Problem

**Find the fewest minutes from corner 1 to corner `n` with a battery that can be swapped at shops.**

```text
Input     Output
4 3 1 2   4
2
1 2
2 3
3 4
```

A full battery covers 2 lanes and the trip has 3. So a swap at corner 2 is needed, giving 3 minutes of riding and 1 of swapping.

## Understand The Problem

- A swap costs a minute and is a choice.
- With 0 units you can only swap, if a shop is there.
- Going back for a swap is allowed.

> **Note:** A later arrival with more charge can win over an earlier one with less.

## Coming Up With The Solution

### Example 1: a shop off the main way

Take `b = 3`, lanes 1-2, 2-3, 3-4, 4-5, and a side lane 3-6 with a shop at 6, with the goal 5. The straight way has 4 lanes, one more than the battery. So Ravi rides to 3, goes to 6, swaps, returns to 3 and goes on. That is 6 rides and 1 swap, 7 minutes.

**Why this example?** It shows that the shop is used only when the charge is short.

### Brute force

Keep a time for every corner and charge level and pass over all lanes until nothing changes. A line of 2000 corners needs thousands of passes.

### Optimal

A state is the corner and the units left, about 100000 states in all. Riding a lane goes to the neighbour with one unit less. At a shop, swapping goes to the same corner with `b` units. Both take 1 minute, so breadth-first search works, and the first state at corner `n` is the answer.

## Writing The Solution

Read the input, call `fewestMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:scooter-battery-swap-shops-run]]

The time complexity is O((n + m) · b) and the extra space is O(n · b).

Common mistake: marking a corner as visited. The rider then cannot return through it after a swap.

**Fuel left is part of where you are.**
