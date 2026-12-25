## Problem

**How do you add a row in `k` fixed parts, all running at the same time?**

```text
Input            Output
7 3              3 10 6
4 1 -2 5 5 0 6   total 19
                 helpers 3 together 3
```

Seven slips cut into three parts give lengths 3, 2 and 2, so the sums are 3, 10 and 6, and three helpers run together.

## Understand The Problem

- The cut is fixed: the first `n % k` parts are one slip longer.
- Every part gets its own thread, even an empty one.
- The sums are returned in part order, whichever helper finishes first.

> **Note:** a future remembers which part it belongs to, so finishing order does not matter.

## Coming Up With The Solution

### Example 1: ten slips and four helpers

With ten slips and four helpers, `base` is 2 and `extra` is 2, so the parts are positions 0 to 2, 3 to 5, 6 to 7 and 8 to 9. Four tasks start one after another without waiting. Then `get()` is called on the first future, the second and so on. If the fourth part finishes first, its result waits inside its future until we ask.

**Why this example?** it shows that uneven parts and late `get()` calls still give the sums in order.

### Brute force

Add the parts one after another in one thread. The sums are right and the cost is O(n), but the helpers never work together, which the task asks for.

### Optimal

Call `std::async(std::launch::async, ...)` once per part and push the future into a vector. After the loop, call `get()` in order. The launch policy must be written: without it the library may postpone the work until `get()`. The sums must be `long long`, because a part of large slips passes the limit of `int`.

## Writing The Solution

Read the input, call `splitTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(k).

Common mistake: calling `get()` in the same loop that launches, which turns the helpers into a queue.

**Launch everything first, collect afterwards.**
