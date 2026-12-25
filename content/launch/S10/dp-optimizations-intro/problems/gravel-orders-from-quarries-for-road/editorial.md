## Problem

**Find the smallest cost of getting at least `W` tonnes from the quarries.**

```text
Input      Output
2 5        20
2 4 10 1
3 3 2 2
```

The first quarry gives 2 to 4 tonnes and the second exactly 3. Only both together reach 5, and the cheapest pair is 2 plus 3, costing 12 and 8.

## Understand The Problem

- Each quarry is used not at all, or once with an order between `lo` and `hi`.
- The cost of an order is the fee plus the rate times the tonnes.
- The total may be larger than `W`.

> **Note:** A low price per tonne does not help if the minimum order forces you to buy far too much. So no greedy order of the quarries works.

## Coming Up With The Solution

### Example 1: an order that must overshoot

Let W be 7, with two quarries that each sell exactly 4 tonnes. One gives only 4, so both are needed and 8 tonnes are bought. The state "7 or more" collects this. A table that allows only exact totals would print -1.

**Why this example?** It shows that the last state is different from the others, because every larger total belongs to it.

### Brute force

Keep the best cost of every total, and for every quarry try every order size from every total. With W = 10^4 and 100 quarries this is about 10^10 steps.

### Optimal

Let `dp[w]` be the smallest cost of w tonnes. For one quarry, `new[w]` is the smaller of `dp[w]` and `dp[u] + fee + rate · (w − u)`, where u lies between `w − hi` and `w − lo`. Rewrite it as `(dp[u] − rate · u) + fee + rate · w`. Only the bracket depends on u, and the window of u slides right as w grows, so a queue with increasing values gives its minimum. The state W means "W or more": for every old u that the largest order can lift to W, the order is `max(lo, W − u)`. The work is O(W) for each quarry.

## Writing The Solution

Read the input, call `cheapestGravel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gravel-orders-from-quarries-fo-run]]

The time complexity is O(n · W) and the extra space is O(W).

Common mistake: updating the same row in place. A quarry is then ordered from twice. Read the old row and write a new one. Also keep the costs in 64 bits.

**When one item may be taken in a range of amounts, take the part that depends on the old state into the key, and slide a window.**
