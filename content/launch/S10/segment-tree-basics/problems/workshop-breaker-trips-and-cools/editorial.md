## Problem

**Count the trips and the final heat when a range of machines is switched on from a given heat.**

```text
Input     Output
4 3 5     2 0
3 4 2 3   2 0
2 1 4 0
1 2 1
2 1 4 1
```

From heat 0, loads 3 and 4 reach 7, a trip. Then 2 and 3 reach 5, another trip.

## Understand The Problem

- A type 1 event changes one load.
- A trip happens at `c` or more, and leaves heat 0.
- A question gives its own start heat `h`.

> **Note:** Because the extra heat is lost, the sum of the loads tells nothing. The order matters.

## Coming Up With The Solution

### Example 1: two blocks

Take `c = 4`, block A with loads 2, 3 and block B with loads 1, 3. A from heat 0 goes to 2, then trips to 0: one trip, end 0. A from heat 2 trips at once, then adds 3: heat 3, one trip. B from 0 goes 1, then trips: end 0. B from 3 trips on the first, then adds 3: heat 3, one trip. Joining A from 0 with B from 0 gives 2 trips.

**Why this example?** It shows that the start heat of a block changes what happens inside it.

### Brute force

Switch on the machines one by one for each question, up to 400 million steps in all.

### Optimal

There are at most 10 possible heats. So for a block, note for each start heat where it ends and how many trips happen. A leaf is easy. To join two blocks, take the end heat `m` of the left one for start `s`, then read the right table at `m` and add the trips. Such tables join in any grouping, so a segment tree holds them. A question does not even need to join tables: it has one heat, which it passes through the covering nodes from left to right.

## Writing The Solution

Read the input, call `breakerRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:workshop-breaker-trips-and-coo-run]]

The time complexity is O((n + q · log n) · c) and the extra space is O(n · c).

Common mistake: carrying the extra heat over. The breaker starts again from exactly 0.

**When the state is tiny, store the answer of a block for every state.**
