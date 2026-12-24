## Problem

**Find the earliest arrival at crossing n when lanes can only be entered while open.**

```text
Input        Output
4 4          9
1 2 4 10 0
1 3 1 10 0
3 2 1 1 5
2 4 2 3 4
```

The route 1, 2, 4 reaches crossing 2 at minute 4, waits until 7 and arrives at 9.

## Understand The Problem

- A lane's cycle has `p + c` minutes and starts open at minute 0.
- Only entering needs an open shutter.
- Waiting at a crossing is free of any limit.

> **Note:** A lane with `c = 0` is always open. Arrival minutes can pass 32 bits.

## Coming Up With The Solution

### Example 1: working out the wait

Let a lane have p = 2 and c = 3 and take 4 minutes. Reaching it at minute 13 gives 13 mod 5 = 3, which is closed. The next cycle starts at 15, so you finish at 19.

**Why this example?** It shows the one formula the search needs.

### Brute force

Relax all lanes again and again until nothing improves. On a chain of 25000 lanes listed backwards each round settles only one crossing, over a billion lane checks.

### Optimal

If you can be at a crossing at minute t, you can also be there at any later minute by waiting. So the earliest arrival is all that matters, and Dijkstra applies. Take the crossing with the smallest known minute. For each lane compute `r = t mod (p + c)`, wait if `r ≥ p`, add `w`, and keep the smaller arrival.

## Writing The Solution

Read the input, call `fastestWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mall-walk-through-timed-shutte-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: dropping a lane just because it is closed when you reach it.

**If waiting is allowed, a timed gate only changes the edge cost inside Dijkstra.**
