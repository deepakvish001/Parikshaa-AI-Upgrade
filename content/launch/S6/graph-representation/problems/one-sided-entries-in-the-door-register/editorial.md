## Problem

**Count the pairs written in only one direction, and find the room in most of them.**

```text
Input   Output
4       4 3
0100
0000
1101
0000
```

Line 1 lists room 2, and line 3 lists rooms 1, 2 and 4. None of these four entries has its mirror, so 4 pairs are doubtful. Three of them contain room 3.

## Understand The Problem

- `rows[i][j]` and `rows[j][i]` talk about the same pair.
- A pair is doubtful when these two characters differ.
- Ties go to the smallest room number.

> **Note:** The register is an adjacency matrix. For two-way doors it must look the same across its diagonal.

## Coming Up With The Solution

### Example 1: three rooms with two wrong entries

Take lines 010, 000 and 100. Pair 1-2 has a 1 and a 0, so it is doubtful. Pair 1-3 has a 0 and a 1, so it is doubtful too. Pair 2-3 has two zeros. Room 1 is in both pairs. The answer is 2 1.

**Why this example?** One pair is wrong above the diagonal and one below it.

### Brute force

List the doubtful pairs, then for each room search the list. The list can hold 124750 pairs, so this is about 60 million checks.

### Optimal

Visit every pair once with `j > i`. Compare the two mirrored characters. When they differ, add 1 to the total and to both rooms. At the end take the first room with the largest count, or 0 when the total is 0.

## Writing The Solution

Read the input, call `registerCheck`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-sided-entries-in-the-door-run]]

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: looping over all `i` and `j`, which counts each pair twice.

**In a matrix, the cells `[i][j]` and `[j][i]` are the two directions of one pair.**
