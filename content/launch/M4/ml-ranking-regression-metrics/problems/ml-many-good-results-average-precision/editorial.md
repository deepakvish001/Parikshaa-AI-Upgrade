## Problem

**Score every search by the precision at each of its good books, then take the mean over the searches that have a good book in the shop.**

```text
Input           Output
2               0.666667 2
2 3             0.791667 2
3 4
2 1
1 0 1 0 1 0 0
2 5
1 3
1 2
1 0 1 1
```

In case 1 the good books of search 1 stand at places 1 and 3, with precisions 1 and 2/3; their sum over 2 is 0.833333. Search 2 scores 0.5, and the mean is 0.666667.

## Understand The Problem

- `lengths` cuts the flat array `rel` into lists; a list can be empty.
- `totals` holds the good books of the whole shop, shown or not.
- The number `k` cuts the list and also limits the divisor.

> **Note:** One good book at place 1 out of four in the shop is not a perfect search. Dividing by what was found would call it one.

## Coming Up With The Solution

### Example 1: two short lists

Take k = 2 and lists `0 1 1` and `1`, with totals 2 and 3. In list 1 only place 2 counts: (1/2) / 2 = 0.25. In list 2: 1 / min(2, 3) = 0.5. The mean is 0.375.

**Why this example?** One list is cut by k and the other has books that were never shown.

### Brute force

Read each list with a loop, count and add. It is right, but in Python 200,000 values cost 200,000 slow steps for every k you try.

### Optimal

Take one running sum of `rel`. The sum just before a list starts belongs to earlier lists, so take it off: what is left is $h_j$. The place is the index minus the start, plus 1. Keep good books with place at most k, and add $h_j / j$ by search number.

## Writing The Solution

Read the input, call `mean_ap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N + q) and the extra space is O(N + q).

Common mistake: Counting a search with total 0 as a 0. It pulls the mean down for a search nobody could answer.

**Divide by what was possible, not by what was found.**
