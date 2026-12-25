## Problem

**How do you compare two lists of books and say where each book stands?**

```text
Input   Output
1       4
3 3     10 DIFF 5 3
40 2    30 OK 1 1
10 5    40 MISSING 2 0
30 1    50 EXTRA 0 4
30 1
50 4
10 3
```

In sample 1 four different ids appear on the two lists. Two are on both, one only in the register and one only on the shelf.

## Understand The Problem

- Every id from either side gets a row.
- A missing side counts as `0` copies, but a real `0` is also possible.
- The merge puts gaps in the count columns, so they become floats.

> **Note:** `_merge` tells the side; the numbers cannot.

## Coming Up With The Solution

### Example 1: a book with no copies

Take register book 2 with 0 copies and shelf book 9 with 6. The outer merge has two rows. Book 2 has `_merge` equal to `left_only`, so it is `MISSING` with `0 0`. Book 9 is `right_only`, so it is `EXTRA` with `0 6`. Had you judged by the numbers, book 2 would look like a match of zero and zero.

**Why this example?** the zero shows why the indicator is needed.

### Brute force

Make a dictionary for each list, take the sorted union of the ids, and test each id against both dictionaries. It works, but you write every rule about missing keys yourself.

### Optimal

The outer merge keeps all ids from both frames. Suffixes rename the two `copies` columns so they can be told apart. The `_merge` column says `left_only`, `right_only` or `both`; only in the last case compare the counts. Then fill the gaps with `0`, turn the columns back into integers, and sort by id.

## Writing The Solution

Read the input, call `stock_check`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((a + b) * log(a + b)) and the extra space is O(a + b).

Common mistake: filling the gaps first and then guessing the side from the zeros.

**Ask the merge where a row came from, do not guess it from the values.**
