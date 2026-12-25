## Problem

**Count the runs of at least K files whose two averages reach P and Q.**

```text
Input     Output
5 2 4 3   3
5 2
3 4
6 3
1 9
4 4
```

After subtracting P = 4 and Q = 3, files 1-2 sum to 0 and 0, files 1-3 to 2 and 0, files 2-3 to 1 and 1. All three are not negative, so there are 3 good bundles.

## Understand The Problem

- A bundle is a run of neighbours.
- Average at least P means total at least P times the length.
- Exactly P counts.

> **Note:** There are two limits and a length rule, so sorting alone cannot solve it.

## Coming Up With The Solution

### Example 1: three files and one limit pair

Take K = 2, P = 5, Q = 5 and files (6,6), (4,4), (7,3). Subtract 5: (1,1), (−1,−1), (2,−2). Prefix sums: (0,0), (1,1), (0,0), (2,−2). Pairs at least 2 apart: (0,0) to (0,0) is fine; (0,0) to (2,−2) fails on days; (1,1) to (2,−2) fails too. The answer is 1.

**Why this example?** It shows an exact tie on both sums, which must count.

### Brute force

Try every start and end. With 50000 files that is more than a billion bundles.

### Optimal

Replace x by x − P and y by y − Q. A bundle from l+1 to r is good when A[r] − A[l] and B[r] − B[l] are both at least 0, and l ≤ r − K. So count pairs of prefix points. Write one list of steps: for each r from K to n, first insert point r − K, then ask about point r. Now "l is far enough left" means "l was inserted before the question". Split the list into halves, merge by A (inserts before questions on equal A), and count B in a Fenwick tree. Compress B first.

## Writing The Solution

Read the input, call `countBundles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:court-record-bundle-averages-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: dropping the empty prefix, or losing ties by putting the question before an equal insert.

**A segment with an average limit is a pair of prefix sums that do not go down.**
