## Problem

**Decide which orders to stitch, and in what order, to lose as little money as possible.**

```text
Input     Output
4         21
2 4 100
4 1 5
1 2 100
3 1 2
```

The two quick orders are stitched first. Keeping order 4 would cost 6 against a fee of 2, and order 2 would cost 7 against a fee of 5.

## Understand The Problem

- The deduction uses the finish hour, so every kept order delays all the orders after it.
- A sent order costs only its fee and takes no time.
- All hours are small, so the total work is at most 5000 hours.

> **Note:** The choice of which to send and the order of work look tangled. They come apart.

## Coming Up With The Solution

### Example 1: two orders that swap

Take orders with t = 10, w = 1 and t = 1, w = 10, both kept. Long first costs 10 + 110 = 120. Short first costs 10 + 11 = 21.

**Why this example?** It shows that the order of kept work matters a lot, and that the rule uses both t and w.

### Brute force

Try every set of kept orders and every order of them. With 500 orders this is hopeless.

### Optimal

Swap two neighbours a and b: a should be first when `t[a] · w[b] < t[b] · w[a]`. So any kept set is stitched by increasing t/w. Sort all orders this way once. Keep `best[T]`, the smallest loss when the kept orders so far use T hours. For each order, `best[T]` becomes the smaller of `best[T] + f` and `best[T - t] + w · T`. Go through T downwards. The answer is the smallest entry.

## Writing The Solution

Read the input, call `minCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-orders-stitch-or-send-o-run]]

The time complexity is O(n · S), S is the sum of all t and the extra space is O(S).

Common mistake: sending an order as soon as its fee is below its own deduction. Keeping it also pushes every later order back.

**First let an exchange argument fix the order, then let a DP make the choices.**
