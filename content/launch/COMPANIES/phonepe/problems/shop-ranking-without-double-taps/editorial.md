## Problem

**Throw away double taps, then rank the shops by money, customers and number, and print the first k.**

```text
Input       Output
7 2 10      8 80 2
0 1 5 40    5 80 1
6 1 5 40
12 1 5 40
13 2 8 40
20 2 8 40
21 4 8 40
30 3 9 30
```

The payment at second 6 is within 10 seconds of the one at second 0, so it is thrown. The one at second 12 is compared with second 0, not with second 6, so it counts. Shops 8 and 5 both reach 80, and shop 8 wins with two customers.

## Understand The Problem

- A double tap needs the same customer, the same shop and the same amount.
- Only counted payments can block a later one.
- A customer is counted once per shop, however often they pay.

> **Note:** The log is already in time order, so one pass in input order is enough to judge every payment.

## Coming Up With The Solution

### Example 1: a chain of taps

Take `w = 5` and one customer paying 10 to one shop at seconds 0, 5 and 10. Second 5 is exactly 5 after second 0, so it is thrown. Second 10 is 10 after the last counted payment, so it counts. The shop total is 20 with one customer.

**Why this example?** It shows the two places where people slip: the edge of the window, and which earlier payment to compare with.

### Brute force

Keep a list of counted payments and search all of it for each new payment. With 70000 payments that is about 2.4 billion checks, too slow in any language.

### Optimal

Only the latest counted time matters for each triple, so keep it in a map. When a payment counts, add its amount to the shop total and add the customer to the shop's set. At the end sort the shops by larger total, then more customers, then smaller number, and take the first k.

## Writing The Solution

Read the input, call `shopRanking`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shop-ranking-without-double-ta-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: saving the time of a thrown payment. Then a string of quick taps keeps the window open for ever.

**In a window rule, say exactly which earlier event starts the window.**
