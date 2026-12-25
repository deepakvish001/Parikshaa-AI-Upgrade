## Problem

**Direct every corridor so that at each door out and in differ by at most 1.**

```text
Input   Output
4 4     <<<>
1 2
2 3
3 1
3 4
```

The walk goes round the triangle and out to door 4. Doors 1 and 2 are balanced, door 3 has one extra going out, and door 4 one extra coming in.

## Understand The Problem

- A door with an even number of corridors must end exactly balanced.
- A door with an odd number must end with a difference of exactly 1.
- The number of odd doors is even, and the map may be in several pieces.

> **Note:** A difference of at most 1 is the best possible at odd doors.

## Coming Up With The Solution

### Example 1: a bent line with a branch

Corridors `1 2`, `2 3`, `2 4`. Doors 1, 2, 3, 4 are all odd, so each joins spare door 0. One loop is 0, 1, 2, 3, 0 and the next is 0, 4, 2, 0. Without the spare corridors, door 2 has one in from 1, one in from 4 and one out to 3.

**Why this example?** It shows that the spare corridors can be dropped and each door loses at most one.

### Brute force

Try all 2^m choices. Fixing corridors one at a time by current balance is fast but wrong, as a later corridor can join two doors that both lean the same way.

### Optimal

Add a spare door 0 joined to every odd door. Now every degree is even, so a walk over unused corridors can only get stuck where it began. Start such a walk at every door that still has unused corridors and direct them as walked: each loop keeps all doors balanced. Each odd door has exactly one spare corridor, so removing it leaves a difference of 1. A pointer per door skips used corridors, giving O(n + m).

## Writing The Solution

Read the input, call `orientCorridors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-way-backstage-corridors-in-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: walking trails without the spare door, or rescanning a busy door's list from the start every time.

**Make every degree even, walk loops, then throw the extra edges away.**
