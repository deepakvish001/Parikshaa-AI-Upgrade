## Problem

**How can a child class add a safe to a till and still let the till do its own paying and counting?**

```text
Input   Output
100 3   150 0
1 50    40 110
3 40    yes 10 110
2 30    2
```

The till starts with 100 and takes 50, giving 150. Locking with 40 sends 110 to the safe. Paying 30 needs nothing from the safe, so the cash drops to 10. One take and one payment make `served` equal to 2.

## Understand The Problem

- `cash` is `protected`, so `ShopTill` may change it; `served` is `private`, so only `Till` counts.
- A lock never adds money to the cash.

> **Note:** a payment that fails must leave cash and safe as they were.

## Coming Up With The Solution

### Example 1: a short till

Start with 8 and lock with 3: cash 3, safe 5. Now pay 7. The cash is short by 4, and 3 plus 5 covers 7, so 4 moves over: cash 7, safe 1. `super.pay(7)` pays it and counts it, leaving cash 0 and safe 1. A payment of 2 now fails, and both amounts stay.

**Why this example?** it shows that only the missing part leaves the safe.

### Brute force

Keeping a second cash field and a second counter in the child compiles, but `take` still changes the parent's `cash`, so the two sets of books drift apart and the printed numbers are wrong.

### Optimal

A `protected` member is open to child classes, so `lock` moves money straight from `cash` to the new field `safe`, only when the cash is above `keep`. The overriding `pay` tops up the cash when the safe can cover the gap, then returns `super.pay(a)`, which checks, subtracts and counts. When the money is not enough the child touches nothing and the parent returns `false`.

## Writing The Solution

Make one `ShopTill`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: moving money before knowing that the payment can succeed.

**Change what you must through the protected field, and let the parent finish the job.**
