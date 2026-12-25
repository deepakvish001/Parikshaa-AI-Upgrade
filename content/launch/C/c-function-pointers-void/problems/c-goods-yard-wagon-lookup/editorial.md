## Problem

**How do you sort by two keys safely and then count the items with one pair of keys quickly?**

```text
Input   Output
4 3     2 3 1 4
2 5     3 2
7 9     1 1
2 1     -1 0
2 5
2 5
7 9
7 8
```

In sample 1 the list is wagons 2, 3, 1, 4. The pair 2 5 covers its last two places, the pair 7 9 the first place, and 7 8 none.

## Understand The Problem

- Priority goes from large to small, due from small to large.
- `qsort` does not keep the old order of equal items, so the wagon number must be the last key.
- A question looks only at priority and due.

> **Note:** equal pairs form one unbroken run in the sorted list.

## Coming Up With The Solution

### Example 1: a run of three

Take the sorted priorities 9, 4, 4, 4, 1, all with the same due, and ask for 4. The first search halves the range until it stands at position 1, the first item that is not before the key. The second search stops at position 4, the first item after the key. The count is 4 minus 1, which is 3.

**Why this example?** neither search looked at every item of the run.

### Brute force

Walk through the whole sorted list for each question and count. With 30000 wagons and 80000 questions that is more than two billion comparisons.

### Optimal

Write `cmpKey` with the pattern `(a > b) - (a < b)`, swapped for priority. `cmpWagon` calls it and, on a tie, compares the numbers. Then run one binary search for the first item not before the key and another for the first item after it. `bsearch` alone finds some match, not the first one.

## Writing The Solution

Read the input, call `findRange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: returning `b - a`; for two values far apart the result wraps and gets the wrong sign.

**Compare, never subtract, and search for the edges of a run, not just for a member.**
