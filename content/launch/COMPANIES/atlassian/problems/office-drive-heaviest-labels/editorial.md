## Problem

**Report the total size of the live files and the `k` heaviest labels.**

```text
Input          Output
4 2            60
7 50 hr        pay 50
8 30 pay,tax   tax 30
7 20 pay
9 10 -
```

File 7 was saved twice, so its old 50 under `hr` is gone. The live files add to 60, `pay` holds 50 and `tax` holds 30.

## Understand The Problem

- A later record of an `id` replaces the whole earlier record.
- Size `0` removes the file.
- The total counts each file once, but a label counts every file that has it.

> **Note:** The work has two stages: find the live files, then group them by label.

## Coming Up With The Solution

### Example 1: a file that moves from one label to another

Save file 2 with size 8 under `a`, then file 3 with size 5 under `b`, then file 2 with size 4 under `b`. File 2 is now 4 under `b`. The total is 9 and `b` holds 9. `a` is empty and is not printed.

**Why this example?** It shows that the old label must lose the file, which a program that adds while reading does not do.

### Brute force

For every record, search the later records for the same id. That is about 2 × 10^8 comparisons for 20000 records, too slow in Python.

### Optimal

Keep a map from `id` to the index of its latest record. Then go over the map once: skip size 0, add to the total, and add the size and one file to each label. Sort the labels by size from large to small, then by file count, then by name, and print the first `k`.

## Writing The Solution

Read the input, call `heaviestLabels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:office-drive-heaviest-labels-run]]

The time complexity is O(n + L log L), L is the number of different labels and the extra space is O(n).

Common mistake: adding sizes while reading the log, and then forgetting to take the old size away from the old labels.

**Settle what is alive first, then add it up.**
