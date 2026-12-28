## Problem

**Build a vector for any name from its pieces, then find the known name that points most nearly the same way.**

```text
Input       Output
1           3 0 0.894427 1.000000 1.000000
2 5 2 4 4
pur 3 3
gao 1 0
4 0
2 0
9 9
-1 3
0 3
1
apur
```

The rows 3, 1 and 1 add up to (3, 3), and dividing by 3 gives (1, 1). With `pur` at (3, 1) the cosine is 0.894427; with `gao` it is 0.707107.

## Understand The Problem

- `<pur` and `apur` are different pieces: the marks tell the start of a name from its middle.
- A known name divides by $k + 1$, because its own vector is one more part.
- The known names are compared through their built vectors, not through `own` alone.

> **Note:** The table has a fixed number of rows. Different pieces can fall into one row, which adds a little noise, but no list of pieces is stored.

## Coming Up With The Solution

### Example 1: a one-number table

Take `lo` = `hi` = 3 and the new name `om`. Marked, it is `<om>`, with pieces `<om` and `om>`. If their rows hold 4 and -1, the vector is 1.5. If `om` were known with own value 6, it would be (4 - 1 + 6) / 3 = 3.

**Why this example?** It shows both rules, and that the own vector changes the divisor too.

### Brute force

Build each vector number by number and compare every pair in loops. With 300 names asked, 300 known and 32 numbers, that is about 2.9 million products for the comparison alone, slow in plain Python.

### Optimal

Write one helper that turns a list of words into a table. For each word gather the row numbers, take `buckets[ids].sum(axis=0)`, add the own vector if there is one, and divide by the number of parts. Then make every row length 1, with a length of 0 replaced by 1. The product of the two tables holds all cosines. Put minus infinity where a name meets itself and take the first column close enough to the largest.

## Writing The Solution

Read the input, call `read_names`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((V + Q) · L · (hi - lo + 1) + Q · V · d) and the extra space is O((V + Q) · d + Q · V).

Common mistake: Leaving the name itself in the race. A known name then always finds itself with cosine 1.

**A new word is not a blank: its pieces already have a meaning.**
