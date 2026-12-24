## Problem

**After each delivery, print the average of the last k delivery times, rounded down.**

```text
Input          Output
3 5            10
10 20 31 6 2   15
               20
               19
               13
```

The first three answers use all times so far. The fourth drops 10 and averages 20, 31 and 6. The fifth drops 20.

## Understand The Problem

- Only the last `k` times count.
- Before `k` deliveries, divide by the number of deliveries so far.
- The total of the window can reach `10^14`.

> **Note:** Rounding down of positive numbers is plain integer division.

## Coming Up With The Solution

### Example 1: a window of two

k = 2 and the times are 4, 8, 2. After 4 the average is 4. After 8 the total is 12 and the average is 6. After 2 the 4 leaves, the total is 10 and the average is 5.

**Why this example?** The third step shows one value entering and one leaving together.

### Brute force

Add the last k times again after every delivery. With k = 50000 and 100000 deliveries that is billions of additions.

### Optimal

The new window differs from the old one by at most two values. Keep a queue and a total. Push the new time and add it. If the queue holds more than `k`, pop the oldest and subtract it. Divide the total by the queue size.

## Writing The Solution

Make one `RecentAverage`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:rider-recent-delivery-average-run]]

The time complexity is O(1) per delivery and the extra space is O(k).

Common mistake: keeping the total in a 32-bit integer.

**A window average needs only its total and the value that leaves.**
