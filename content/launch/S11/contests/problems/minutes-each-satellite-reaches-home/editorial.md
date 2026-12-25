## Problem

**With links that exist during intervals, count for each satellite the minutes it can reach a gateway.**

```text
Input      Output
4 3 1 10   10 5 3 0
1
2 3 1 6
1 2 4 8
3 4 9 10
```

The link 1-2 gives satellite 2 five minutes. Satellite 3 is behind it and needs both links, which leaves three.

## Understand The Problem

- Nothing changes between two consecutive moments where a link starts or ends.
- A minute counts for the whole group that holds a gateway.
- The times go up to 10^9, so whole stretches are counted at once.

> **Note:** A gateway is online for all T minutes even when it has no link at all.

## Coming Up With The Solution

### Example 1: a group that gets a gateway late

A link joins satellites 1 and 2 for minutes 1 to 10, and a link from 2 to gateway 3 lives only in minute 8. Satellites 1 and 2 are a group all the time, but they are online for just one minute.

**Why this example?** It shows that being in a group and being online are different things, and only the second one is counted.

### Brute force

Build a union-find for every stretch and add its length to every online satellite. With 25000 links there are up to 50000 stretches, over a billion steps.

### Optimal

Cut time at all starts and ends, and put each link on the segment tree nodes that cover its stretches. Walk the tree with a union-find that joins by size and has no path compression, so every join can be undone. Keep a clock of minutes already passed, and a number `credit` on each node: the answer of a satellite is the sum of credits on its path to the root, plus the clock if the root has a gateway. When a child root joins a parent root, rewrite the two credits so that this sum stays the same for everyone; do the reverse when undoing. At the end all joins are undone and each satellite reads its own credit.

## Writing The Solution

Read the input, call `minutesOnline`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:minutes-each-satellite-reaches-run]]

The time complexity is O((n + m log m) log n) and the extra space is O(n + m log m).

Common mistake: giving a newly joined group the minutes its new parent collected before the join. Subtract them when joining and add them back when undoing.

**Undoable union-find plus a lazy value at the roots counts time without visiting the members.**
