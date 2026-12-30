## Problem

**Keep numbers in neighbouring ranges, cut a range in half when it is too full, and find the range of a number.**

```text
Input        Output
13           70 1
3            split 1 2 40
add 40       39 1
add 10       40 2
add 70       split 2 3 70
find 70      scan 2 3
add 20       scan 1
find 39      scan 2
find 40
add 55
add 90
scan 45 75
scan 0 5
scan 40 40
```

After four meters partition 1 is cut at 40. A question for 40 now goes to 2, a question for 39 to 1, though no meter 39 exists.

## Understand The Problem

- The ranges have no gaps: each number, stored or not, has exactly one partition.
- A partition's number says when it was made, not where it stands.
- Neighbouring meters lie together, so a scan asks only a few partitions. Hashing would have to ask all.

> **Note:** A split moves about half of one partition and touches no other. That is why a store can grow in this way while it works.

## Coming Up With The Solution

### Example 1: the directory after two splits

Take `limit` 2 and add 30, 10, 20: partition 1 keeps 10, partition 2 starts at 20. Add 15 and 12: partition 1 has 10, 12, 15 and splits at 12. From left to right the starts are 0, 12, 20 and the numbers 1, 3, 2.

**Why this example?** The newest partition stands in the middle. Order by number is not order by range.

### Brute force

Look at all starts for each question. With `limit` 1 and thousands of meters there are thousands of starts to read each time.

### Optimal

Keep starts, numbers and meters in three lists, from left to right. `bisect_right(starts, x) - 1` is the place of the last start that is not larger than `x`. A split inserts beside the old place in all three lists. A scan is the piece of the numbers from the place of `low` to the place of `high`.

## Writing The Solution

Make one `Ranges`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log s) to find, O(limit + s) for a split, for s partitions and the extra space is O(k + s).

Common mistake: Beginning a scan at the first `start` inside the span. The partition that covers `low` nearly always began earlier, and its meters would be missing from the bill.

**Ranges make neighbours cheap to read; the price is that rising keys all land on the last partition.**
