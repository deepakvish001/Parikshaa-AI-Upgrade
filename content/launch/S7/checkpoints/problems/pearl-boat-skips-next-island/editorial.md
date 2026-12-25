## Problem

**Sail from island 1 to island n with jumps of 2 or 3 and collect the most.**

```text
Input             Output
6                 16
5 100 -2 4 -1 7
```

With values 5 100 -2 4 -1 7, the routes to island 6 are 1, 3, 6 for 10 and 1, 4, 6 for 16. So the answer is 16.

## Understand The Problem

- A jump always passes over at least one island.
- Only islands where the boat stops count.
- The finish must be exactly island n.

> **Note:** Island 2 can never be reached, so its large value is a trap.

## Coming Up With The Solution

### Example 1: five islands with one toll

Take the values 2 9 -4 1 6. Island 5 is reached from island 3 or island 2, and island 2 is unreachable. So the route is 1, 3, 5 and gives 2 - 4 + 6 = 4.

**Why this example?** A toll has to be paid, because no other route ends at the last island.

### Brute force

Try both jumps from each island and keep the best finish. The number of routes grows exponentially, so it cannot handle 100000 islands.

### Optimal

The last jump into island i comes from i - 2 or i - 3. So the best total at i is its value plus the larger best of those two. Islands without any reachable predecessor stay marked as unreachable and are never used. One pass from left to right fills everything, and the answer is at island n.

## Writing The Solution

Read the input, call `mostPearls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pearl-boat-skips-next-island-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: starting unreachable islands at zero, which makes impossible routes look possible.

**Keep unreachable states apart from states worth zero.**
