## Problem

**After every join or leave, find the number of same-troop blocks on the ring.**

```text
Input   Output
4 5     3
1 1 2   2
1 3 4   1
1 2 4   2
2 2     2
2 2
```

In the first sample the stretches fall from 3 to 1 as the troops join. When scout 2 leaves, his seat and the rest form 2 stretches.

## Understand The Problem

- Seats never move; only troops change.
- A leave splits nothing except the one scout from his troop.
- The last seat and the first seat are neighbours.

> **Note:** A troop may sit on many separate stretches, so troops and stretches are different counts.

## Coming Up With The Solution

### Example 1: join two, then a third

Take 3 scouts. Join 1 and 3: seats 3 and 1 are one stretch and seat 2 is another, so 2. Join 2 with 1: no neighbour pair differs, but the ring is still 1 stretch.

**Why this example?** It shows the wrap around the ring and the special case of one troop.

### Brute force

Recolour by scanning all seats and recount after every event. That is billions of steps.

### Optimal

A new stretch starts exactly where two neighbours differ, so keep that number and print at least 1. Each troop keeps a linked list of its members. To join, move the members of the smaller troop one by one and fix the two pairs around each. To leave, move one scout to a new list. A scout moves rarely, because his troop at least doubles each time he is moved by a join.

## Writing The Solution

Read the input, call `countStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:troop-stretches-around-the-rin-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: moving the second troop without comparing sizes, or printing 0 when the ring is one troop.

**Keep the answer as a sum over neighbour pairs, and recolour the smaller side.**
