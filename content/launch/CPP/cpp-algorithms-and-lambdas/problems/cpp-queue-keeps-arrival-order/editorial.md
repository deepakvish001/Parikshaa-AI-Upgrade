## Problem

**How do you order a queue by group number while people of one group keep their turns?**

```text
Input     Output
3         bela
amit 2    amit
bela 1    chand
chand 3
```

The groups are 2, 1 and 3, all different, so bela of group 1 goes first, then amit, then chand.

## Understand The Problem

- The vector is already in order of arrival.
- Only the group may move a student ahead of another one.

> **Note:** the names are never compared.

## Coming Up With The Solution

### Example 1: two groups, mixed in the queue

Take `tia 2`, `sam 1`, `bo 2`, `raj 1`. Group 1 is sam and then raj, because sam arrived before raj. Group 2 is tia and then bo. The answer is sam, raj, tia, bo. Ordering by name would have put raj before sam, which is wrong.

**Why this example?** in both groups the arrival order differs from the alphabetical order.

### Brute force

Walk through the whole queue once for group 1, once for group 2, and so on up to 5, printing the matching names. It is correct and fast here only because there are just five groups.

### Optimal

`std::sort` promises an order only between items that the comparator tells apart. Two students of one group are equal to it, so it may place them either way; with a long queue it really does move them. `std::stable_sort` takes the same arguments and promises more: equal items stay as they were. So compare only the groups in a lambda, `return a.group < b.group;`, and pass it to `stable_sort`. Nothing about arrival time needs to be stored, because the starting vector already holds it.

## Writing The Solution

Read the input, call `serveOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: trusting `sort` because it looked right on a short list.

**Use stable_sort when the old order among equals is part of the answer.**
