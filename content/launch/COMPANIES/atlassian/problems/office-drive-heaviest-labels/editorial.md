## Problem

**Report the total size and the `k` heaviest labels, where a file counts under every prefix of its label.**

```text
Input                   Output
4 4                     110
50 photos/trip/goa      photos 70
30 docs/tax             photos/trip 50
20 photos/home          photos/trip/goa 50
10 docs                 docs 40
```

`photos` holds 50 + 20 = 70. `photos/trip` and `photos/trip/goa` hold 50 each with one file, so the shorter name comes first. `docs` holds 30 + 10 = 40. The total counts each file once: 110.

## Understand The Problem

- A label `a/b/c` stands for three labels: `a`, `a/b` and `a/b/c`.
- The same part name in two places, like `x/b` and `y/b`, gives two different labels.
- The total is not the sum of the label sizes.

> **Note:** The key of a group is the whole prefix, not the last part.

## Coming Up With The Solution

### Example 1: the same name under two folders

Files of size 8 in `work/old` and 5 in `home/old`. The labels are `work` 8, `work/old` 8, `home` 5 and `home/old` 5. There is no label `old` with 13. The total is 13.

**Why this example?** It shows that a part alone cannot be the key.

### Brute force

List the distinct prefixes, and for each one scan all files. With up to 90000 prefixes and 30000 files that is more than 10^9 checks, far too slow.

### Optimal

Go over the files once. Cut the label at every `/` and at its end, and add the size and one file to each prefix in a hash map. That is at most 3 updates for a file. A list searched from the start for each prefix is not enough: with many labels it needs billions of comparisons. At the end sort the labels by size from large to small, then by file count, then by name, and print the first `k`.

## Writing The Solution

Read the input, call `heaviestLabels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:office-drive-heaviest-labels-run]]

The time complexity is O(n + L log L), where L is the number of different prefixes, and the extra space is O(L).

Common mistake: grouping by the full label only, or by each part name alone.

**A nested label is just a few keys: one for every prefix.**
