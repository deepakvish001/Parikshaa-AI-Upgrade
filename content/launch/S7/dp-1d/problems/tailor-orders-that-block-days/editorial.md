## Problem

**Pick orders that do not overlap and end in time, so that the total pay is largest.**

```text
Input                 Output
5                     900
3 1 2 1 4
500 200 300 400 900
```

Taking day 1 (3 days, 500) and then day 4 (1 day, 400) gives 900. The order of day 5 needs 4 days, so it cannot fit.

## Understand The Problem

- Day `i` has one order with `need[i]` days of work and pay `pay[i]`.
- The work starts the same day.
- Unfinished work after day `n` is not allowed.

> **Note:** A refused customer never comes back, so each day is decided once.

## Coming Up With The Solution

### Example 1: a tempting first order

Take need 3, 1, 1 and pay 5, 4, 4. From day 3 the best is 4. From day 2 it is max(4, 4 + 4) = 8. From day 1 it is max(8, 5 + 0) = 8. So the first order is refused.

**Why this example?** The first order pays the most, but taking it loses more than it gains. A greedy rule fails here.

### Brute force

From every free day, try both choices and take the larger one. That is up to 2^n paths, far too many for 100000 days.

### Optimal

Once Salma is free on day `i`, the money she can still earn does not depend on what she did before. Call it `best[i]`. Refusing gives `best[i + 1]`. Accepting gives `pay[i] + best[i + need[i]]`, allowed only when `i + need[i]` is at most `n` (counting days from 0). Fill from the last day backwards, with `best[n] = 0`. The answer is `best[0]`.

## Writing The Solution

Read the input, call `bestPay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-orders-that-block-days-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: accepting an order whenever free, or losing the order that ends exactly on the last day.

**When a choice today jumps you forward, solve from the end.**
