## Problem

**For each plumber message, name the leaking pipe with the highest current severity.**

```text
Input   Output
7       3 1 0
3 4
1 7
3 9
1 2
0 0
0 0
0 0
```

Pipes 3 and 1 are reported twice, and only the second report counts. Pipe 3 at 9 goes first, then pipe 1 at 2, then there is nothing.

## Understand The Problem

- A report replaces the old severity of that pipe.
- A fixed pipe leaks again only after a new report.
- An answer of 0 means no pipe is leaking.

> **Note:** A heap can give you the top quickly, but it cannot find a given pipe inside it quickly.

## Coming Up With The Solution

### Example 1: a lowered report

Pipe 4 is reported with 10, pipe 6 with 7, and then pipe 4 with 3. The plumber goes out. The top entry says pipe 4 has 10, but the array says 3, so it is dropped. The next entry, pipe 6 with 7, matches and pipe 6 is fixed.

**Why this example?** It shows that the top of the heap can be out of date.

### Brute force

Keep a map of leaking pipes and scan it at every visit. With 50000 leaks and 50000 visits this is more than a billion steps.

### Optimal

Keep `now[pipe]`, the current severity, with 0 for no leak. Every report writes it and pushes a new entry ordered by severity, then pipe number. At a visit, pop entries whose severity differs from `now`. The first one that matches is the answer: set its `now` to 0. Each entry is pushed once and popped at most once.

## Writing The Solution

Read the input, call `fixOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:leaking-pipe-latest-report-fir-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: forgetting to skip old entries, or forgetting to clear `now` after a fix, so the same pipe is fixed twice.

**In a heap, mark entries as outdated and remove them only when they surface.**
