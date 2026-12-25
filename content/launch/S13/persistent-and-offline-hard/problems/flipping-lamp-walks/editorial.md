## Problem

**For each miner find the first day on which a walk with an odd number of tunnels leads from `a` to `b`.**

```text
Input   Output
6 5 3   4
1 2     5
2 3     -1
4 5
3 4
3 1
1 4
4 4
2 6
```

Miner 2 starts and ends in cave 4. Until day 4 each round trip has an even length. The tunnel 3-1 of day 5 closes the triangle 1, 2, 3, and he can walk around it once.

## Understand The Problem

- The lamp ends off exactly when the number of tunnels is odd.
- A walk may use a tunnel again and again, so an odd round trip anywhere in the group can be added to any walk.
- With `a = b`, the miner needs an odd round trip.

> **Note:** What is possible on one day is possible on every later day.

## Coming Up With The Solution

### Example 1: a triangle that comes later

Take the tunnels 1-2, 2-3, 3-4, 4-2. A miner goes from 1 to 3. On day 2 his only parity is even. On day 4 the round trip 2, 3, 4 has length 3. So he walks 1, 2, 4, 3 with three tunnels, and the answer is 4.

**Why this example?** The caves were joined long before. The answer came from a round trip that closed later.

### Brute force

Add the tunnels again for every miner. That is up to 20000 · 40000 steps, too slow.

### Optimal

Give each cave a side in its group, stored in a DSU as the parity to its parent. A tunnel inside a group whose ends are on the same side makes the group odd. An odd group stays odd when it merges. A miner is fine if his caves share a group and are on different sides or the group is odd. Now search for all miners at once. In one round, put each miner at the middle of his range of days, sweep the days once, and halve his range at his day. After about 16 rounds each range is a single day.

## Writing The Solution

Read the input, call `lampDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flipping-lamp-walks-run]]

The time complexity is O((n + m + q) · log m · log n) and the extra space is O(n + m + q).

Common mistake: losing the odd mark when a small group is hung under a larger one.

**If a check for one day needs a sweep, sweep once per round for everybody.**
