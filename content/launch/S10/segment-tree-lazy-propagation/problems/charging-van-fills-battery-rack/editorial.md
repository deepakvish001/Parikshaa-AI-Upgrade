## Problem

**Pour units rightward from a battery and take ranges out, reporting the last battery used, the leftover or the charge removed.**

```text
Input     Output
4 5       3 0
5 3 4 6   4 0
1 2 5     7
1 1 8     4 8
2 2 3     0 2
1 1 20
1 3 2
```

The vans of sample 1 fill batteries 2 and 3 first, then 1, 3 and 4. Removing 2 to 3 gives 7. The third van has 8 units left, and the fourth finds no room.

## Understand The Problem

- A battery already full is passed without loss.
- The last battery is one that really received charge.
- A removal empties the batteries.

> **Note:** k can be 10^10, so use 64 bits.

## Coming Up With The Solution

### Example 1: three batteries

Capacities 4, 2, 5. A van at 1 with 5 units fills battery 1 and puts 1 into battery 2. Another with 10 units from 1 gives 1 and 5, keeping 4 and ending at battery 3.

**Why this example?** It shows skipping a full battery and a leftover at the end of the rack.

### Brute force

Walk battery by battery, about 1 billion steps when the rack is nearly full.

### Optimal

Each node keeps capacity, free room, the rightmost battery with room and a full or empty mark. Pouring from p takes a whole node when its room fits into the units left, otherwise it goes to the children. Only the path to p and the path to the stopping point are opened. A removal is a normal range assign that returns capacity minus room.

## Writing The Solution

Read the input, call `chargeRack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:charging-van-fills-battery-rac-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: filling whole nodes but not updating the rightmost free battery after emptying.

**When a process consumes a prefix of free room, settle whole nodes and descend only where it stops.**
