## Problem

**Send two different enough tests that break the most entries.**

```text
Input   Output
4 8 3   4
0 4
1 4
4 1
2 2
```

The tests with 2 and 5 islands break all four entries.

## Understand The Problem

- An entry fails for x from `a + 1` to `S − b − 1`.
- The range can be empty.
- An entry that fails both tests counts once.

> **Note:** The best single test need not be part of the best pair.

## Coming Up With The Solution

### Example 1: a tempting middle

Take ranges 1..2, 1..2, 4..5, 4..5 and three ranges 2..4 holding the point 3. The test 3 alone breaks 3, but tests 2 and 4 break all 7.

**Why this example?** It shows why picking the first test greedily fails.

### Brute force

Try every pair of tests and count. That is billions of pairs for S = 100000.

### Optimal

Each entry is a range of x. Let cover(x) be the number of ranges at x. For the larger test r, a smaller test l gains cover(l) minus the ranges that hold both. A range that holds r also holds l exactly when it starts at or before l. So when r enters a range starting at s, subtract 1 from all l ≥ s, and add it back when r leaves. A segment tree gives the maximum over l ≤ r − G.

## Writing The Solution

Read the input, call `mostBroken`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-stress-tests-far-apart-run]]

The time complexity is O((n + S) log S) and the extra space is O(S + n).

Common mistake: adding cover(l) and cover(r) without removing the shared entries.

**Fix one of two choices by a sweep and keep the other's value updated.**
