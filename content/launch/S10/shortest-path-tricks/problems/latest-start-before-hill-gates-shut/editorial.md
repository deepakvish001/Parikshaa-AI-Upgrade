## Problem

**Find the latest minute to leave village 1 and still reach village n by time T.**

```text
Input           Output
3 3 100         80
1 2 10 0 100
2 3 10 30 100
1 3 50 60 90
```

Walking backwards, village 3 has minute 100, village 2 gets 90 and village 1 gets 80. The direct road is rejected because its latest entry is before it opens.

## Understand The Problem

- A road can be entered at minute `s` only if `open ≤ s` and `s + len ≤ close`.
- Waiting is free in villages, so being early is never a problem.
- The answer is `-1` when no start from minute 0 works, and `T` when `n` is 1.

> **Note:** Because waiting is allowed, if you can succeed from a village at some minute, you can also succeed from any earlier minute.

## Coming Up With The Solution

### Example 1: a late gate

Take `T = 100`, a road 1-2 of 5 minutes open in 0..20, and a road 2-3 of 5 minutes open in 80..100. From village 3, the latest entry to road 2-3 is 95. From village 2 at minute 95, road 1-2 shuts at 20, so the latest entry is 15. Meera leaves at 15, then waits in village 2.

**Why this example?** The answer comes from the first gate, not from the deadline, and she waits for a long time in the middle.

### Brute force

Keep the latest minute of every village and go over all roads again and again until nothing changes. A chain of 20000 villages needs about 20000 rounds, which is 400 million checks.

### Optimal

For each village store `late`, the latest minute to be there. Set `late[n] = T`. Through a road from `v` back to `u`, the value is `min(close, late[v]) - len`, and it counts only if it is at least `open`. Going through a road never gives a later minute than the one you came from, so the largest unfinished value is final. A max-heap does the rest.

## Writing The Solution

Read the input, call `latestStart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:latest-start-before-hill-gates-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: writing `min(close, late[v] - len)`. That allows entering just before the gate shuts and walking on a closed road.

**When the start time is unknown and the end time is fixed, search from the end.**
