## Problem

**After tunnels open and close, say how high an ambulance can drive from a village.**

```text
Input     Output
5 5       1
1 2 3 3   3
2 4       1
1 3
2 5
1 3
2 5
```

Before any change the road from 4 to 1 is open, so the answer is 1. After the tunnel above 3 closes, the drive from 5 goes to 3 and stops. After it opens, the drive reaches 1.

## Understand The Problem

- A toggle changes one tunnel, the one above v.
- The ambulance never goes down.
- A closed tunnel right above v means the answer is v.

> **Note:** The number of closed tunnels above a village can only stay or fall while you go up.

## Coming Up With The Solution

### Example 1: two closed tunnels on one long road

Take the road 1, 2, 3, 4, 5 and close the tunnels above 2 and above 4. The counts from village 1 down are 0, 1, 1, 2, 2. From 5 the highest ancestor with count 2 is 4. From 3 it is 2, because 1 has count 0.

**Why this example?** Two closed tunnels show that only the nearest one above matters.

### Brute force

Walk up from v while the tunnel above is open. On one long road with 40000 events this is billions of steps.

### Optimal

Let count(v) be the closed tunnels between v and village 1. Closing the tunnel above c adds 1 to the whole subtree of c, which is one block of entry times, so use a Fenwick tree with range update and point query. Going up, count never grows, so the answer is the highest ancestor with count equal to count(v). Binary lifting finds it: try jumps from large to small and jump only if the count stays the same.

## Writing The Solution

Read the input, call `highestReach`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:closed-tunnels-how-far-up-run]]

The time complexity is O((n + q) log² n) and the extra space is O(n log n).

Common mistake: adding at v only. Every village below v also sees the closed tunnel.

**An edge change is a subtree change, and a monotone path value can be searched with jumps.**
