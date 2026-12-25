## Problem

**Find the largest number of crates that can be sold in `n` days.**

```text
Input     Output
4 2 2     7
5 0 4 0
1 3 2 9
```

Day 1 sells 1 crate and only 2 of the remaining 4 fit in the room. They are sold on day 2. The same happens with the crates of day 3, so the total is 7.

## Understand The Problem

- `a[i]` crates arrive on day `i` and `b[i]` crates are wanted that day.
- A crate from day `i` is dead after day `i + L - 1`.
- At night at most `C` good crates stay.

> **Note:** Crates are not sold one by one. Numbers reach 10^9, so work with groups.

## Coming Up With The Solution

### Example 1: a room of 1 crate

Take `L = 2`, `C = 1`, arrivals 3 and 0, demand 1 and 5. Day 1 sells 1 crate and 2 are left, but only 1 fits. Day 2 sells that 1. The total is 2.

**Why this example?** It shows that the room limit can waste stock even when buyers come the next day.

### Brute force

Try every way of selling and keeping crates by age, and remember each state. The number of states grows with the sizes of the groups, so it only works for tiny inputs.

### Optimal

Compare two good crates. The older one expires first, so it has fewer chances left. If a plan sells the newer one today and keeps the older one, swapping them never hurts. So sell the oldest first. When the room is too full, throw the oldest too. Keep the groups in a queue by arrival day. Each day add the new group, take `b[i]` crates from the front, remove the expired group, and cut from the front until at most `C` remain. Each group enters and leaves once.

## Writing The Solution

Read the input, call `cratesSold`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mandi-cold-room-fresh-stock-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: selling the freshest crates first, because they look best. The old ones then die in the room.

**When all items are worth the same, use the one that expires first and drop that one too.**
