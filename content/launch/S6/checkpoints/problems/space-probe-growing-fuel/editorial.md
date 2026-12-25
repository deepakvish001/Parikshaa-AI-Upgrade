## Problem

**For each start and starting fuel, find the fuel the probe ends with.**

```text
Input     Output
4 3 3     7
2 3 4 5   3
1 2 4     15
2 3 8
3 4 30
1 2
1 1
4 10
```

The first mission has 2 units and gets 2 at planet 1. The lane of need 4 opens, planet 2 adds 3, and 7 is below the need 8.

## Understand The Problem

- A lane never closes again, because fuel never goes down.
- The order of visiting does not change the final fuel.
- Missions do not change each other.

> **Note:** The answer is the total fuel of a group of planets plus p.

## Coming Up With The Solution

### Example 1: a chain that unlocks itself

Take planets with fuel 1, 2, 4 and lanes of need 1 and 3 in a line. Start at planet 1 with 0: fuel 1 opens the first lane, fuel 3 opens the second, and the end is 7.

**Why this example?** It shows that fuel taken on the way opens the next lane.

### Brute force

For each mission grow the visited set with a priority queue of lane needs. With 20000 missions over 20000 lanes this is hundreds of millions of steps.

### Optimal

Join lanes by increasing need and give every merge a new node with the sum of fuel. A mission at node x can move to the parent if p plus sum of x is at least the need of that merge. So x must satisfy need − sum ≤ p all the way up. Keep for every node 2^k ancestors and the largest need − sum on the way, and jump from large k to small.

## Writing The Solution

Read the input, call `finalFuel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:space-probe-growing-fuel-run]]

The time complexity is O((n + m + q) log n) and the extra space is O(n log n).

Common mistake: comparing the need with the starting fuel only.

**A merge tree turns "how far can I go" into one climb.**
