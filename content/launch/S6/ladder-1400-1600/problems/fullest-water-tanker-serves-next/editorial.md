## Problem

**For every water request, say which tanker serves it, following the pick and refill rules.**

```text
Input       Output
2 5 3 2     1 2 1 0 2
10 8
5 7 4 6 6
```

Tanker 1 has the most water first, then tanker 2. Both fall below 3 litres and leave. Request 4 finds no tanker. Tanker 2 returns full in time for request 5.

## Understand The Problem

- Only present tankers take part, and only the fullest one is tried.
- A tanker leaves only when the litres left are strictly less than `r`.
- After leaving in request `i` it is usable again from request `i+T+1`.

> **Note:** Every tanker is away for the same number of requests, so tankers come back in the order they left.

## Coming Up With The Solution

### Example 1: one tanker that leaves and returns

Take one tanker of 10 litres, `r = 4`, `T = 1` and requests 7, 2, 5. It serves 7, keeps 3 and leaves. Request 2 finds nobody, so 0. It is back full for request 3 and serves 5.

**Why this example?** It shows the wait of exactly `T` requests and the refill.

### Brute force

For each request scan all tankers for the fullest present one. With 50000 tankers and requests this is 2.5 billion checks, too slow.

### Optimal

Keep present tankers in a max-heap ordered by water, smaller number first on ties. Before request `i`, move every tanker whose return turn has arrived from the queue back into the heap, with full water. If the heap top cannot give `x`, write 0. Otherwise pop it, subtract `x`, and either push it back or add `(i+T+1, j)` to the queue.

## Writing The Solution

Read the input, call `serveRequests`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fullest-water-tanker-serves-ne-run]]

The time complexity is O((m + n) log m) and the extra space is O(m).

Common mistake: putting the return turn at `i+T`, which gives the tanker back one request too soon.

**A heap picks the biggest, and a plain queue handles equal waiting times.**
