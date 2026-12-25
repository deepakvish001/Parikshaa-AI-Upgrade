## Problem

**Find the earliest minute to reach village `n` when every bridge is open only in repeating windows.**

```text
Input          Output
3 3            14
1 2 3 5 5
2 3 4 6 4
1 3 15 15 30
```

Village 2 is reached at minute 3. The open part 0 to 6 of bridge 2-3 cannot hold a crossing from 3 to 7, so you wait until minute 10 and arrive at 14. The direct bridge arrives at 15.

## Understand The Problem

- The whole crossing must fit in one open part.
- Arriving exactly at the closing minute is allowed.
- A bridge with `w > a` is useless.

> **Note:** Times can pass the 32-bit limit, so use 64 bits.

## Coming Up With The Solution

### Example 1: one wait at a bridge

Take a bridge with `a = 8`, `b = 4` and `w = 5`. At minute 2 the crossing ends at 7, inside the open part, so go now. At minute 6 it would end at 11, when the bridge is closed. The next open part starts at 12, so arrive at 17.

**Why this example?** It compares a lucky arrival with an unlucky one.

### Brute force

Improve arrival minutes over all bridges until nothing changes. A long chain of villages listed backwards needs thousands of passes, too slow.

### Optimal

If you reach a village earlier you can do everything a later arrival does, by waiting. So the earliest arrival of each village is what matters, and Dijkstra applies. From minute `t`, let `r = t mod (a+b)`. If `r + w ≤ a`, start now. Otherwise start at the next cycle, `t - r + a + b`. Push `start + w` for the neighbour.

## Writing The Solution

Read the input, call `earliestArrival`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flood-bridges-open-window-cros-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: checking only that the bridge is open at the start. The crossing must also end before it closes.

**When waiting is allowed, a time-dependent road still works with Dijkstra.**
