## Problem

**How can counters written separately all run once, in whatever order they are combined?**

```text
Input   Output
2       Lab+ Desk Lab-
1 Lab   400
0       Desk
        100
```

With `Scan` and `Pharmacy` the order is `Scan`, `Lab`, `Pharmacy`, `Desk`. The plus marks follow it and the minus marks come back in reverse.

## Understand The Problem

- `type(name, parents, {})` is the same as writing `class Visit(parents): pass`.
- The method order keeps a child before its parent and the listed parents in the listed order.

> **Note:** the amount is changed on the way back, so the last counter in the order is applied first.

## Coming Up With The Solution

### Example 1: the same two counters, swapped

For `Tax Pharmacy` the order is Tax, Pharmacy, Desk: the desk gives 100, pharmacy makes 250, tax makes 275. For `Pharmacy Tax`, tax runs on 100 first and makes 110, then pharmacy makes 260.

**Why this example?** the order of the parents alone changed the bill.

### Brute force

Build the list of counters by hand, putting `Lab` behind `Scan` when it is not listed, refuse `Lab` before `Scan`, then apply the rules from the far end. It must be rewritten for every new family of classes.

### Optimal

Python already computes the order, called the MRO, and `super()` follows it. So each child logs, calls `super().total(log)` once, logs again and changes the amount. In `Lab`, the next class may be `Pharmacy` and not `Desk`. When no order can satisfy all the rules, as with `Lab` listed before its child `Scan`, `type` raises `TypeError`.

## Writing The Solution

Make one `Desk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k) and the extra space is O(k).

Common mistake: calling `Desk.total(self, log)` inside a child. It passes every single-counter test and silently drops the counters that should follow.

**`super()` means next in line, not parent.**
