## Problem

**Add up, over all `n!` arrival orders, how many requests the clerk accepts.**

```text
Input   Output
3 3     10
1 2
2 3
3 3
```

With requests A, B, C, four orders accept two requests and two orders accept only B, so the total is 10.

## Understand The Problem

- A request blocks all days from `l[i]` to `r[i]`.
- The order of arrival decides who gets the days.
- Equal requests are counted as different people.

> **Note:** Total over all orders equals `n!` times the average of one random order.

## Coming Up With The Solution

### Example 1: one long request against two short ones

Days 1..2 with requests `1 2`, `1 1`, `2 2`. The first to arrive is each of them with chance 1/3. The long one gives 1. Each short one gives 2, since the other short one still fits. The average is 5/3, and 5/3 · 6 = 10.

**Why this example?** It shows that only the first arrival inside a free block needs a case split.

### Brute force

Play all `n!` orders. Even 20 requests make this impossible, and here `n` is 100000.

### Optimal

Let `E[L][R]` be the expected count when days `L..R` are free. Only requests inside the block can be accepted there. The first of them is uniform and is surely accepted. It splits the block into two parts that never meet again, and inside each part the order is still random. Group the requests by their start day for the left part and by their end day for the right part. Then every block costs O(T), and all blocks cost O(T^3). Use modular inverses for the averages.

## Writing The Solution

Read the input, call `totalHeld`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:judge-accepts-requests-in-any-run]]

The time complexity is O(T^3 + n) and the extra space is O(T^2).

Common mistake: merging equal requests. They change the chance of who arrives first.

**In a random order, ask who comes first and let it split the problem.**
