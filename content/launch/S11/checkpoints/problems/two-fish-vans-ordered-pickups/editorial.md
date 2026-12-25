## Problem

**Choose a van for each request so that the total fuel cost is as small as possible.**

```text
Input        Output
5 0 10 1 2   7
2 8 2 8 3
```

Van A settles at 2 and van B at 8 for a total of 6. The last request costs van A one more kilometre, so the answer is 7.

## Understand The Problem

- Order is fixed, so only the choice of van matters.
- Moving an idle van early never helps: the direct drive later is not longer.
- Costs exceed 32 bits.

> **Note:** Because the vans have different rates, you must remember which van made the last trip.

## Coming Up With The Solution

### Example 1: a switch that pays

Van A at 0 with rate 1, van B at 20 with rate 1, requests 3, 18, 4. Van A takes 3, van B takes 18, and van A takes 4. The cost is 3 + 2 + 1 = 6, while one van alone would pay 3 + 15 + 14 = 32.

**Why this example?** It shows why the place of the idle van has to be kept.

### Brute force

Keep the cheapest cost for every pair of van places. The idle van can be at any earlier request, so this is quadratic.

### Optimal

After request i one van is at x[i]. Keep two tables, by which van that is, indexed by the place y of the other. If the same van serves the next request, every entry grows by the same amount, held in one number. If the other van serves it, the new idle place is x[i] and the value is the minimum of cost[y] + rate · |y − x|. Split at x: left entries need cost − rate·y and right entries need cost + rate·y, each a Fenwick tree of minimums. Entries only ever get smaller, so that is enough.

## Writing The Solution

Read the input, call `cheapestFuel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-fish-vans-ordered-pickups-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Sending whichever van is cheaper for the current request. It can leave that van far from everything that follows.

**When one server's place is known, put the other one's place in the state and update all of them together.**
