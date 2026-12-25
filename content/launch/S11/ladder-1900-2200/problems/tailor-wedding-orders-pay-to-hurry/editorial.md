## Problem

**Buy the missing minutes as cheaply as possible so that every order meets its deadline.**

```text
Input      Output
4 2 3      8
4 4 4 5
3 1 5 2
5 4 9 1
2 1 10 7
```

The first deadline holds as it is. Each later deadline is passed by a little, and each minute is bought from the cheapest source: an order with room, or the next early minute.

## Understand The Problem

- Saving a minute on an order moves every later finish one minute earlier.
- Deadlines are checked in the order of work, and working by increasing deadline is best.
- An early minute moves every finish earlier at once; if all help is not enough, print `-1`.

> **Note:** The decision for an order can change later, so buy minutes only when a deadline forces you.

## Coming Up With The Solution

### Example 1: a cheap early order

Take orders (4, 1, deadline 4, price 1) and (3, 3, deadline 5, price 9). The total is 7, so 2 minutes are needed. The first order gives them for 2 rupees.

**Why this example?** The order that is late cannot be shortened at all. The help has to come from an earlier one.

### Brute force

Try every number of early and saved minutes and check the deadlines. The number of choices is a product of up to 10^5 terms.

### Optimal

Sort by deadline and keep a running total. Push each order into a min-heap with its price and its room `a - b`. While the total is above the current deadline, compare the cheapest entry with `(used + 1) · e`. If early is cheaper, take `min(E - used, excess, top // e - used)` early minutes and add the series sum. Else save `min(room, excess)` minutes on the order. No source left means `-1`.

## Writing The Solution

Read the input, call `minPayment`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-wedding-orders-pay-to-h-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: buying early minutes one by one, or opening early only when no order can be shortened.

**Commit to nothing early: keep all options in a heap and buy the cheapest one when a deadline asks.**
