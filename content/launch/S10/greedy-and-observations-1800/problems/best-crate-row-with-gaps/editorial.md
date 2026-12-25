## Problem

**Choose `k` crates at least `g` places apart whose list of grades is the largest, comparing from the front.**

```text
Input               Output
9 4 2               9 9 7 6
3 9 4 8 9 2 7 1 6
```

With 9 crates, 4 picks and a gap of 2, the picks are the grades 9, 9, 7 and 6.

## Understand The Problem

- The grades keep the order of the line.
- Positions of chosen crates differ by at least `g`.
- `-1` means that `k` crates do not fit at all.

> **Note:** A large grade late in the line cannot make up for a smaller grade early in the list.

## Coming Up With The Solution

### Example 1: a tie for the maximum

Take grades 7, 2, 7, 5 with `k = 2` and `g = 2`. The first pick may be among the first two crates, so it takes the 7 at position 1. The second may be at positions 3 or 4 and takes 7. The row is 7, 7.

**Why this example?** It shows the range of the first pick and why room must be left.

### Brute force

Try every allowed set of positions. The number of sets is far too large for 50000 crates.

### Optimal

The first grade matters more than all the rest, so make it as large as possible among positions that still leave room: up to `n-1-(k-1)g`. Among equal grades take the leftmost, since it leaves the widest range for what follows. Repeat with the range starting `g` places after the pick. Its right end grows by `g` each time and its left end never moves back, so a deque of decreasing grades gives every maximum in total linear time.

## Writing The Solution

Read the input, call `bestRow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-crate-row-with-gaps-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using the usual stack and counting every later crate as usable. With a gap only about one in `g` of them can be taken, so too much gets removed.

**For the largest list, fix one place at a time and keep just enough room for the rest.**
