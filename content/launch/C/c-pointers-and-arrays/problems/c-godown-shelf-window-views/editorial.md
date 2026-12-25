## Problem

**How do you narrow a view made of a pointer and a length, keeping only the positions that exist?**

```text
Input       Output
5 3         1 3 9
4 9 2 7 5   1 2 9
C 1 3       0 5 9
C -1 3
R
```

The first request gives the view `9 2 7`, starting at 1. The second asks positions -1 to 1 of that view; only 0 and 1 exist, so `9 2` remains. `R` brings back the whole row.

## Understand The Problem

- Positions in a request are counted inside the current view, not inside the row.
- Positions that do not exist are dropped, at the front and at the back.

> **Note:** an empty view still has a definite start, so the pointer must be right even when the length is 0.

## Coming Up With The Solution

### Example 1: a request that begins too early

Take a view of four crates and the request `-1 3`. The asked positions are -1, 0 and 1, so the first position is -1 and the end is 2. Clip the first to 0 and keep the end 2, because it is inside 0 to 4. The new view is the old pointer plus 0 with length 2.

**Why this example?** moving the start to 0 did not keep the count of 3; one asked position was lost for good.

### Brute force

Look at every position of the view and keep those inside the range. It is correct, but it walks the whole view and in C it would need a copy of the positions.

### Optimal

Compute `lo = from` and `hi = from + count`. With these limits the sum stays inside `int`. Push `lo` into 0 to `v.len`, cut `hi` down to `v.len`, and raise it to `lo` if it fell below. The new view is `v.p + lo` with length `hi - lo`. No crate is copied, so nesting views costs nothing. `heaviest` walks a pointer from `v.p` up to `v.p + v.len`; reaching one past the last element is allowed, reading it is not.

## Writing The Solution

Read the input, call `clip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(1).

Common mistake: moving a negative `from` to 0 first and only then adding `count`, which gives the caller more crates than were asked.

**Clip the two ends of a range separately, then take their difference.**
