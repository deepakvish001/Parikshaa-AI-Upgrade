## Problem

**Find the k-th note of a song written with nested repeats.**

```text
Input        Output
7            c
2(ab)3(cd)
```

`2(ab)` plays 4 notes, so 3 of the 7 are left. `3(cd)` plays 6 notes, so the note is inside it. Place 3 in copies of `cd` is place 1 of a copy, the letter c.

## Understand The Problem

- A count applies only to the bracket right after it.
- A count may have many digits.
- `-` is printed when the song ends before `k`.

> **Note:** The played song can be longer than any memory, so it is never built.

## Coming Up With The Solution

### Example 1: a repeat inside a repeat

In `2(a3(b))c` the inner repeat plays 3 notes, the inside of the outer one 4, and the outer one 8. For `k = 6` we go into the outer repeat with `k = 2`. The `a` takes one, then we are at place 1 of `3(b)`, which is `b`.

**Why this example?** Two levels show how `k` shrinks first by a remainder and then by skipping.

### Brute force

Writing out the whole song cannot work: with counts of a billion it fits nowhere. Measuring each bracket again at every level avoids that, but deep nesting makes it repeat the same work thousands of times.

### Optimal

One pass with a stack finds how long each bracket's inside plays. Stop every length at a value above 10^18, so it never overflows. Then walk the sheet. A note uses up one of `k`. At a bracket, multiply the inside length by the count. If `k` is beyond that, subtract it and jump to the closing bracket. If not, replace `k` with its place inside one copy and continue inside.

## Writing The Solution

Read the input, call `kthNote`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:folded-song-sheet-kth-note-run]]

The time complexity is O(length of the sheet) and the extra space is O(length of the sheet).

Common mistake: reading only one digit of a count, or letting nested lengths overflow.

**You do not build a long string to read one place of it.**
