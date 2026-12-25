## Problem

**Find the earliest minute by which all bags can leave when at most `k` may change stops.**

```text
Input     Output
4 5 1     7
2 2 2 4
```

On stop 2 the three bags would leave at 2, 7 and 12. Moving one of them to stop 0 leaves 0, 2, 4 and 7 as the leaving minutes, so 7 is enough.

## Understand The Problem

- A stop `r` offers the minutes `r, r+L, r+2L, ...` and no other stop offers them.
- Different stops never share a minute, so the only limit is the minutes of each stop.
- A bag left on its stop costs nothing from `k`.

> **Note:** If minute `T` works, every later minute works too.

## Coming Up With The Solution

### Example 1: two crowded stops

Take `L = 10`, `k = 2` and four bags on stop 0 and four on stop 1. By `T = 21`, stop 0 has minutes 0, 10, 20 and stop 1 has 1, 11, 21, so one bag from each is extra. That is 2, which is allowed. By `T = 20`, stop 1 offers only two minutes and 3 bags are extra.

**Why this example?** The moves must be split between the two stops; emptying only one is not enough.

### Brute force

Try all stops for all bags and count the changes. That is `L^n`, only for tiny inputs.

### Optimal

Binary search `T`. Stop `r` can serve `room = (T - r) // L + 1` bags, or none if `T < r`. Every bag above `room` must move, so the sum of these must be at most `k`. The moved bags need free minutes elsewhere. All stops together offer exactly `T + 1` minutes, from 0 to `T`, so there is room for everyone if `T + 1 ≥ n`. Only stops that hold bags need to be visited.

## Writing The Solution

Read the input, call `lastMinute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:carousel-hatch-last-bag-minute-run]]

The time complexity is O(n log(n · L)) and the extra space is O(n).

Common mistake: forgetting the condition `T ≥ n - 1`.

**Check a finishing time by asking how much each slot can hold and how much overflows.**
