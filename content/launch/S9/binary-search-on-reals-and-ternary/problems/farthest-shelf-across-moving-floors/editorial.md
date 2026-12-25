## Problem

**Spend `T` minutes crossing all zones so that the total sideways movement is as large as possible.**

```text
Input   Output
3 15    12.000000000
3 1
3 1
3 1
```

The three zones are the same, so each gets 5 minutes. A 5 m walk over 3 m of depth moves 4 m sideways, and 3 · 4 = 12.

## Understand The Problem

- `h[i]` is the depth that must be crossed, `v[i]` the walking speed there.
- The sideways distances of all zones add up.
- `-1` means even the straight walk is too slow.

> **Note:** T is never close to the straight time, so there is no doubtful case.

## Coming Up With The Solution

### Example 1: a slow zone and a fast zone

Zone A is 3 m at speed 1, zone B is 3 m at speed 2, and T = 10. Straight takes 4.5 minutes. Slanting in B is cheap: one extra minute there gives 2 m of walk. So B should be far more slanted than A, and both slants grow together as T grows.

**Why this example?** It shows that equal time shares or one straight line cannot be best.

### Brute force

Share the minutes among zones and keep moving time between pairs. It works for a few zones but is far too slow for 10^4.

### Optimal

At the best plan one more minute gives the same extra distance in every zone, or time would be moved. That rate is v / sin(angle), so sin(angle) / v is the same everywhere. Choose the tangent u of the angle in the fastest zone. With r = v / top speed, a zone takes (h / v) · sqrt((1 + u²) / (1 + (1 − r²) u²)) minutes. This grows with u, so bisect u until it uses T, then add up h · r · u / sqrt(1 + (1 − r²) u²).

## Writing The Solution

Read the input, call `farthest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:farthest-shelf-across-moving-f-run]]

The time complexity is O(n · 200) and the extra space is O(n).

Common mistake: bisecting the sine itself. Near 1, tiny changes make huge distances and precision is lost.

**When many choices share one limit, find the single number that is equal for all.**
