## Problem

**Choose the route that wastes the least voucher value, and among those the smallest bill.**

```text
Input   Output
2 3 5   0 10
1 4 2
3 2 3
```

The routes cost 10, 10 and 9. A bill of 10 is exactly two vouchers of 5, while 9 wastes 1.

## Understand The Problem

- Waste is the gap from the bill to the next multiple of `k`.
- A bill that is already a multiple wastes 0.
- Waste matters first, the bill second.

> **Note:** A dearer route can be the better one.

## Coming Up With The Solution

### Example 1: keeping two remainders

With `k = 4`, a stop reached with bills 6 and 9 keeps both, since their remainders are 2 and 1. If the next fee is 3, they become 9 and 12. The bill 12 wastes nothing.

**Why this example?** Dropping 9 because it is larger than 6 would lose the best answer.

### Brute force

Walk every route and compare the pairs. With 100 rows and columns there are about 10 to the power 58 routes.

### Optimal

Only the remainder decides the waste, and for one remainder the smallest bill is always best, because later fees add equally to every bill. So keep, for each stop, `k` numbers: the smallest bill for each remainder. Build them from the stop above and the stop on the left. At the last stop try waste 0, 1, 2 and so on, with remainder `(k - waste) % k`, and take the first that exists.

## Writing The Solution

Read the input, call `bestRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:travel-vouchers-least-wasted-m-run]]

The time complexity is O(n · m · k) and the extra space is O(m · k).

Common mistake: keeping only the cheapest bill at each stop.

**When only the remainder matters at the end, put the remainder into the state.**
