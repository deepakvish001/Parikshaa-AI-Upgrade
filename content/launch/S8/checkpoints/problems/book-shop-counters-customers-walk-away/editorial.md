## Problem

**Count the customers who get billed and find when the last bill ends.**

```text
Input   Output
5 2 3   3 10
0 10
1 4
2 5
3 2
6 1
```

Two counters take customers 1 and 2 at once. Customer 3 waits until minute 5, exactly 3 minutes, which is allowed. The next two would wait too long. Three are billed and the last bill ends at minute 10.

## Understand The Problem

- `p` is the longest wait that a customer accepts, and waiting exactly `p` is fine.
- A customer who leaves changes nothing at any counter.
- The second number is the largest end time, not the end of the last customer.

> **Note:** Which counter is chosen among equally early ones never changes the answer, because only the free times matter.

## Coming Up With The Solution

### Example 1: one counter and an impatient second customer

With one counter and p = 1, take customers (0, 4), (2, 3) and (3, 2). The first ends at 4. The second would wait 2 and leaves. The third waits 1, starts at 4 and ends at 6. Two are billed, last end 6.

**Why this example?** It shows that the one who left does not push the next one back.

### Brute force

Scan all k counters for every customer. With tens of thousands of counters and customers this is billions of steps.

### Optimal

Only the earliest free time matters for a new customer, so keep all free times in a min-heap that starts with k zeros. The start is the larger of the arrival and the top. If start minus arrival is at most p, replace the top with the end time, count the customer, and update the largest end.

## Writing The Solution

Read the input, call `billing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:book-shop-counters-customers-w-run]]

The time complexity is O(n log k) and the extra space is O(k).

Common mistake: giving counters out in turn instead of taking the one that frees first.

**When the earliest free resource is wanted again and again, use a min-heap.**
