## Problem

**For each visitor, find the smallest window around shelf p that holds k files with year at most Y.**

```text
Input                                Output
7 5                                  1
1990 2005 1970 2010 1985 2000 1975   3
4 1990 2                             0
4 1990 3                             3
2 2005 1                             -1
6 1975 2
1 1970 2
```

The first visitor may read shelves 1, 3, 5 and 7. A reach of 1 already covers shelves 3 and 5.

## Understand The Problem

- A file is readable when its year is not above the pass.
- The window is centred at p and is simply cut at the ends of the corridor.
- `-1` depends only on Y and k, not on p.

> **Note:** The versions here follow the years, not the shelf numbers.

## Coming Up With The Solution

### Example 1: a lopsided window

Take years 3, 8, 8, 8, 3 and a visitor at shelf 2 with pass 3 and k = 2. Readable shelves are 1 and 5. Reach 1 covers shelf 1 only. Reach 3 covers shelves 1 to 5, and reach 2 stops at shelf 4, so the answer is 3.

**Why this example?** One file is near and the other is far on the longer side.

### Brute force

Sort the distances of all readable files for each visitor. That is about 600 million distances in the worst case, before sorting.

### Optimal

Sort the shelves by year and add them one by one to a segment tree, keeping every version. The version after all years up to Y marks exactly the readable shelves, found by binary search on the sorted years. If it marks fewer than k shelves, print -1. Otherwise the number of marked shelves in `p-D..p+D` only grows with D, so binary search D. Each count is two walks down one version.

## Writing The Solution

Read the input, call `walkDistance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:released-files-kth-nearest-she-run]]

The time complexity is O((n + q log n) log n) and the extra space is O(n log n).

Common mistake: searching only up to the nearer end of the corridor.

**When a condition is a threshold on values, build the versions in order of the values.**
