## Problem

**Find the longest unbroken run of orders in which at most one seller has more than k orders, and where it first starts.**

```text
Input           Output
7 1             5 3
1 2 1 2 3 1 1
```

With k = 1, a seller is heavy from 2 orders on. Positions 3 to 7 hold 1 2 3 1 1, where only seller 1 is heavy, so the length is 5 and the start is 3.

## Understand The Problem

- `seller[i]` is the seller of the i-th order in arrival order.
- A seller with exactly `k` orders in the run is not heavy.
- The answer is a length and a 1-based start.

> **Note:** If a run is allowed, every run inside it is also allowed, because counts only get smaller. This is why the left end never has to move back.

## Coming Up With The Solution

### Example 1: two sellers that both want the exemption

Take k = 1 and orders 4 4 6 6 4. The window grows to 4 4 6, with seller 4 heavy. Order four makes seller 6 heavy too, so we drop from the left until seller 4 has one order: 4 6 6. The last order makes 4 heavy again, so we drop until only 6 6 4 is left. The longest run had 3 orders and started at position 1.

**Why this example?** It shows that the exempt seller is not fixed. It is simply whoever is heavy in the current window.

### Brute force

Try every start and end and count the sellers of that run again. With 100000 orders there are about 5 billion runs, far too many, even before counting.

### Optimal

Move the right end one order at a time. Keep a count per seller and a number `heavy`. When a count goes from `k` to `k + 1`, add one to `heavy`. While `heavy` is 2, remove the leftmost order, and subtract one from `heavy` when that seller falls from `k + 1` to `k`. After that the window is the longest allowed run that ends here. Update the best only when it is strictly longer.

## Writing The Solution

Read the input, call `longestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-order-run-one-bulk-sel-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: fixing the exempt seller in advance, for example the most frequent seller of the whole day.

**Count the rule breakers in the window, not only the values.**
