## Problem

**Count the moves until no shop on the ring is negative.**

```text
Input    Output
3        3
-2 2 1
```

The three moves are forced one after another, and at the end the balances 0, 1, 0 have no negative value.

## Understand The Problem

- The total `S` never changes.
- A move changes the signs of one shop and adds to two neighbours.
- The count is the same for every order of picking.

> **Note:** Prefix sums turn the odd rule into ordinary sorting.

## Coming Up With The Solution

### Example 1: one debt between two rich shops

Take 4, -3, 4, 0. The total is 5 and the prefix sums are 4, 1, 5, 5. The only pair in the wrong order is 4 before 1, so there is one move: the balances become 1, 3, 1, 0.

**Why this example?** It shows that one negative balance is one adjacent pair of prefix sums out of order.

### Brute force

Play the moves. Each is fast, but their number can pass `10^20`.

### Optimal

Let `P[i]` be the prefix sum, continued forever with `P[i+n] = P[i] + S`. A move at a negative shop swaps `P[i-1]` and `P[i]` in every period, so it removes exactly one inversion per period. If `S > 0` the count of inversions is finite; if `S <= 0` and something is negative, it never ends. For positions `i, j` of one period with `P[i] > P[j]`, the copies give `ceil((P[i]-P[j])/S)` inversions, one fewer if `j < i`. Write `P = q*S + r`: the ceil is the gap of the `q` plus 1 when the larger value has the larger `r`. Sum the gaps after sorting, and count both kinds of pairs with a Fenwick tree.

## Writing The Solution

Read the input, call `countMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-of-shop-loans-settling-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using the absolute value of `floor((P[j]-P[i])/S)`, or 64-bit counting.

**When an operation swaps neighbours in a hidden sequence, the number of operations is its number of inversions.**
