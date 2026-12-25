## Problem

**Which function gives back a second name, a shallow copy or a full copy of a list of rows?**

```text
Input            Output
2 outer 2        no
2 1 2            2
1 7              [1,9][7]
copy set 1 2 9   [1,9][7][4]
copy row 4
```

In sample 1 the copy is a new outer list, so the two sheets are not one object, but both rows are the same lists. The 9 written in row 1 is seen from both, while the new row belongs to the copy alone.

## Understand The Problem

- A list does not hold other lists inside itself; it holds references to them.
- The count of shared rows is 0 only when every row was copied.
- `set` and `add` change a row in place; `swap` puts another row in the outer list.

> **Note:** `copy.deepcopy` also works for the full copy, at any depth.

## Coming Up With The Solution

### Example 1: one shared row

Let `a = [[3]]` and `b = list(a)`. There are two outer lists and one row. After `b[0].append(8)` both show `[[3,8]]`. After `b[0] = [1]` only `b` changes, because the outer list of `b` now points to a different row and `a` still points to the old one.

**Why this example?** it shows the difference between changing an object and pointing somewhere else.

### Brute force

Make each new list with a loop and `append`. It is right and costs the same, but it is longer and it is easy to append the old row where a fresh one was needed.

### Optimal

Ask which level has to be new. For `same` none, so return `sheet`. For `outer` only the outer list, so return `list(sheet)` or `sheet[:]`. For `full` the outer list and each row, so build a list of `list(row)`. The numbers need no copy because a number can never be changed in place.

## Writing The Solution

Read the input, call `make_copy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * k) and the extra space is O(n * k).

Common mistake: believing that `sheet[:]` protects the rows; it copies only the first level.

**Count the levels and copy each level that must be private.**
