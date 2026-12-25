## Problem

**Count the orders that grow one stretch of booths, with every booth taken inside its time window.**

```text
Input   Output
3       2
1 3
1 1
2 3
```

Booth 2 is ready only in hour 1, so it starts; the other two follow in either order.

## Understand The Problem

- The inspected booths are always one unbroken stretch.
- A stretch of length `L` is complete exactly after hour `L`.
- So the booth added last to a stretch is inspected in hour `L`.

> **Note:** The hour never needs its own dimension: the stretch already tells it.

## Coming Up With The Solution

### Example 1: three booths, one opening late

Take 3 booths with windows 1 to 3, 1 to 2 and 3 to 3. Single stretches give 1, 1, 0. For booths 1-2, both ends fit hour 2, giving 2. For booths 2-3, booth 3 is not ready in hour 2, but booth 2 is, adding booth 2 to the stretch {3}, which has 0 ways. So it is 0. The whole road ends with booth 1 or 3 in hour 3: booth 3 gives 2, booth 1 gives 0, so the answer is 2.

**Why this example?** A stretch can have zero ways although one end fits.

### Brute force

Try every order and check it. Even the valid orders alone can be 2^2499.

### Optimal

Let `f(l, r)` be the number of ways to inspect exactly booths `l` to `r` in the first `L = r − l + 1` hours. The last booth is an end of the stretch. If booth `l` is ready in hour `L`, add `f(l+1, r)`. If booth `r` is ready, add `f(l, r−1)`. Fill by increasing length and keep only one row, so the memory is linear.

## Writing The Solution

Read the input, call `countOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:booth-row-inspection-orders-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: checking only the latest hour. A booth also has an earliest hour, and the start booth must be ready in hour 1.

**When a process keeps one interval, its ends and the time are the same information.**
