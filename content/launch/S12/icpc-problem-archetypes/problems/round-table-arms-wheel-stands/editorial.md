## Problem

**Find the least number of minutes to finish the work of all stands on a ring with k arms.**

```text
Input       Output
5 4         8
3 3 3 3 3
```

Each neighbouring pair holds 6 minutes, but the ring of 5 stands can keep only 2 busy. 15 divided by 2, rounded up, is 8.

## Understand The Problem

- `a[i]` is work, not a single job: it can be cut into separate minutes.
- One arm serves one stand in one minute.
- The first and the last stand are neighbours too.

> **Note:** Each limit is easy to see. The surprise is that nothing else is needed.

## Coming Up With The Solution

### Example 1: one heavy stand and an odd ring

Take 3 stands with work 4, 1, 1 and 2 arms. Only 1 stand can be busy in a ring of 3, so 6 minutes are needed. The biggest pair is only 5, so the total decides.

**Why this example?** It shows that the number of arms can be useless, because the ring itself allows fewer.

### Brute force

Try every allowed set of stands for each minute and remember states. It grows exponentially and works only for a few small stands.

### Optimal

Two neighbours never share a minute, so the time is at least their sum. A minute serves at most `m = min(k, n // 2)` stands, so the time is at least the total divided by `m`. For time `T` equal to the larger of the two, walk the stands in order and give them minutes cyclically on a track of length `T`, using every second position of the ring first; the two limits keep neighbours apart. So the answer is the larger limit.

## Writing The Solution

Read the input, call `minMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-table-arms-wheel-stands-run]]

The time complexity is O(n) and the extra space is O(1) besides the input.

Common mistake: dividing by `k` when `k` is larger than `n // 2`.

**First write every simple lower bound, then check by brute force if they are enough.**
