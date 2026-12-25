## Problem

**With limited money for helpers, make the worst lateness as small as possible.**

```text
Input     Output
3 4       1
4 4 2 5
5 7 3 2
3 9 1 1
```

Without helpers the lots finish at 4, 9 and 12, so the worst lateness is 3. Three rupees buy two well placed minutes and bring it to 1.

## Understand The Problem

- Saving a minute on a lot helps that lot and every lot weighed after it, never one before it.
- Money is one shared budget, minutes are limited per lot.
- The answer is 0 when everything can be on time.

> **Note:** The order by truck time is best for any lengths, so buying minutes never changes it.

## Coming Up With The Solution

### Example 1: two lots, the first one cheap

Take lots (4 minutes, due 4, save up to 3, price 1) and (4 minutes, due 6, save up to 3, price 100) with 3 rupees. The second finishes at 8. Buying 2 minutes on the first costs 2 rupees and makes both on time, so the answer is 0.

**Why this example?** The late lot is the second, but the minutes should come from the first.

### Brute force

Try every number of saved minutes for every lot and every order. Already ten lots make this millions of plans times millions of orders.

### Optimal

Weigh by truck time. Guess lateness `L`; lot `i` must finish by `d[i] + L`. Walk in order, add each lot's offer to a min-heap by price, and when the time used passes the limit, buy from the cheapest offer. Buying late is safe: every offer in the heap helps the present lot and all later ones equally. A larger `L` never costs more, so binary search it.

## Writing The Solution

Read the input, call `leastLate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hired-hands-budget-least-late-run]]

The time complexity is O(n log n log(Σt)) and the extra space is O(n).

Common mistake: buying the cheapest minutes of the whole day. A lot weighed later cannot help an earlier one.

**Decide what to pay for only when a limit breaks, and pay the cheapest offer seen so far.**
