## Problem

**Simulate the docks and report the ships that leave and the busiest dock.**

```text
Input   Output
4 2 3   1 2
0 10
1 4
2 5
3 2
```

Docks 1 and 2 are taken by the first two ships. The third books dock 2 and waits 3, which is allowed. The fourth would wait 7 and leaves. Dock 2 serves 2 ships.

## Understand The Problem

- A dock that ends at minute `a` is free for a ship of minute `a`.
- A wait of exactly `w` is fine.
- A booked dock gets its new end from the old end plus `d`.

> **Note:** With many bookings on one dock the end time can reach about 5·10^10, so use 64-bit numbers.

## Coming Up With The Solution

### Example 1: one dock, a short queue

Take one dock, `w = 3`, ships (0, 5), (3, 4), (4, 1). The first ends at 5. The second waits 2 and ends at 9. The third would wait 5 and leaves. One ship leaves, dock 1 is busiest.

**Why this example?** It shows that a waiting ship moves the dock's end time forward for those who come later.

### Brute force

Keep each dock's end time in a list and scan it for every ship. With 50000 docks and ships this is billions of checks.

### Optimal

Keep free dock numbers in one min-heap and busy docks as (end, number) in another. Before an arrival move every finished dock to the free heap. If one is free take the smallest number; otherwise look at the busy top and either book it or let the ship leave. Count served ships per dock.

## Writing The Solution

Read the input, call `portReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:space-docks-impatient-ships-run]]

The time complexity is O((n + k) log k) and the extra space is O(k).

Common mistake: using one heap ordered by end time for both cases. Then a free dock with a larger number can win over a free dock with a smaller number.

**Two different orders need two heaps.**
