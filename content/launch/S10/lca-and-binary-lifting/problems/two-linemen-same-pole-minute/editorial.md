## Problem

**For each pair of trips, find the first minute at which both linemen are on one pole.**

```text
Input       Output
6 4         2
1 2 3 2 3   -1
1 4 4 1 1   1
1 4 4 1 0   -1
5 4 1 6 0
5 1 4 6 0
```

In the first pair the routes are the same line of poles walked in opposite ways, and the second man starts a minute late. They reach pole 3 together at minute 2.

## Understand The Problem

- `s` delays only the second lineman.
- A lineman is not on the grid before he starts or after he arrives.
- Only whole minutes and poles count, not the middle of a line.

> **Note:** Two tree paths share either nothing or one path of poles.

## Coming Up With The Solution

### Example 1: a chain where one man waits to start

Take a chain 1-2-3-4-5. The first goes from 1 to 5, the second from 5 to 1 starting at minute 2. At minute 2 they are on 3 and 5, at minute 3 on 4 and 4. So the answer is 3.

**Why this example?** The delay changes the parity of the gap, so it decides whether they meet on a pole or cross on a line.

### Brute force

Write both routes as lists and compare them minute by minute. On a long chain that is 30000 steps for each of 30000 pairs.

### Optimal

The deepest of the three pairwise ancestors of `a`, `b`, `c` is the pole of route `a`-`b` nearest to `c`. Doing this for `c` and `d` gives the two ends of the common path, if the routes meet. Order the ends as the first man sees them. He is at offset `i` at minute `p + i`. If the second walks the same way, the two arrival times at the first end must be equal. If he walks the other way and reaches the far end at minute `q`, then `p + i = q + L - i`, where `L` is the number of lines. The offset `i` must be whole and from 0 to `L`.

## Writing The Solution

Read the input, call `meetMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-linemen-same-pole-minute-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: accepting a half minute, when the two only cross each other on a line.

**First find where two walkers can meet, then ask when.**
