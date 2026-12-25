## Problem

**Which books are late, and what fine does every book owe?**

```text
Input      Output
2          1 3
4 7 2      0 0 6 0
3 7 10 0   0
2 5 1      0 0
1 2
```

Book 3 has been out for 10 days against a limit of 7, so it owes 3 days times 2 rupees. Book 2 is out for exactly 7 days, which is not more than the limit.

## Understand The Problem

- The list holds book numbers, which are one more than the indexes.
- The fines array is as long as `days`, with zeros for books that are on time.

> **Note:** "more than" means the comparison is strict.

## Coming Up With The Solution

### Example 1: two late books

Take days 4, 9, 5, 8 with limit 5 and rate 10. The mask is False, True, False, True. `nonzero` gives indexes 1 and 3, so the books are 2 and 4. `where` takes (days - 5) * 10 at the True places and 0 elsewhere: 0, 40, 0, 30.

**Why this example?** it has a book just at the limit, which stays off the list.

### Brute force

A loop over the books can append the number of each late one and compute each fine. It is right, but it runs the comparison in Python one value at a time.

### Optimal

Writing `days > limit` compares every element at once and gives a boolean mask. `np.nonzero` returns a tuple with one array per dimension, so for a 1-D mask take element `[0]` and add 1. `np.where` has two forms; with three arguments it chooses element by element between the second and the third, which builds the fines in one line. The original array is only read.

## Writing The Solution

Read the input, call `overdue`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the `[0]` or the `+ 1` after `nonzero`, so the list shows indexes instead of book numbers.

**Make the mask once, then ask it for positions or use it to choose values.**
