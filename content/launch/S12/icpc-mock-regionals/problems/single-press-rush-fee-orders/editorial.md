## Problem

**Meet every deadline on one press by buying time cuts as cheaply as possible.**

```text
Input     Output
3         5
5 6 3 2
4 8 2 5
3 9 1 1
```

In deadline order the finish times would be 5, 9 and 12 against 6, 8 and 9. The greedy buys three minutes in total, always the cheapest one among the orders already placed, and pays 5.

## Understand The Problem

- Cutting a minute of an order moves every later order one minute earlier.
- An order can give at most `r_i` minutes.
- For fixed times, working by deadline is the best order.

> **Note:** The order of work does not depend on the cuts, because earliest deadline first is best for any set of times.

## Coming Up With The Solution

### Example 1: an earlier cheap order pays for a later one

Take `(t, d, r, c)` = `(4, 5, 3, 1)` and `(4, 6, 3, 10)`. The first ends at 4, on time. The second ends at 8, two late. Cutting the second costs 10 a minute, cutting the first costs 1 and helps just as much. So buy 2 minutes from the first and pay 2.

**Why this example?** It shows that the late order is often not the one to pay for.

### Brute force

Try every number of cut minutes for every order. With 30000 orders the number of choices is astronomically large.

### Optimal

Sort by deadline. When order `i` is placed, only orders placed so far can make it finish earlier, and each minute of any of them helps it equally. Minutes bought for them also help all later deadlines. So it is safe to delay every purchase until a deadline forces it, and then buy the cheapest minute available. A swap argument shows this: any plan that uses a dearer minute here can exchange it for the cheaper unused one without breaking a deadline. Keep a min-heap of price and minutes left.

## Writing The Solution

Read the input, call `cheapestRush`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:single-press-rush-fee-orders-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: cutting only the order that is late.

**Delay a decision until forced, then undo the cheapest thing you can.**
