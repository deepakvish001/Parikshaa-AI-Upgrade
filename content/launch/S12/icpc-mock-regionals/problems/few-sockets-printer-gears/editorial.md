## Problem

**Choose at most `k` printers and find the first minute with `m` finished gears.**

```text
Input    Output
3 2 10   14
2 3 1
3 2 2
10 5 0
```

At minute 14 the two best printers give 6 + 4 = 10, and one minute earlier only 9.

## Understand The Problem

- The printers are chosen once and then work together.
- A cycle of printer `i` is `c_i·t_i` minutes of work and `r_i` minutes of rest.
- The rest after the last needed gear does not matter.

> **Note:** The best set of printers depends on the finish time, so it cannot be fixed in advance.

## Coming Up With The Solution

### Example 1: a fast printer that rests a lot

Printer A makes a gear in 1 minute but rests 100 minutes after each one. Printer B makes a gear in 3 minutes and hardly rests. With one socket and 1 gear, A wins. With 10 gears, B needs 30 minutes and A needs more than 900.

**Why this example?** It shows that sorting by speed alone is wrong.

### Brute force

Try the minutes one by one. The answer can be around 2·10^15, so this never ends.

### Optimal

If `m` gears are possible by minute `T`, they are also possible later, so binary search on `T`. For a fixed `T`, a printer with cycle length `len` makes `T // len · c + min(c, T % len // t)` gears. The `k` printers with the largest numbers give the most, so add them and compare with `m`. A safe upper end is the time one printer alone needs. About 51 checks are enough.

## Writing The Solution

Read the input, call `earliestMinute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:few-sockets-printer-gears-run]]

The time complexity is O(n log n · log(answer)) and the extra space is O(n).

Common mistake: forgetting `min(c, ...)`, so a printer makes gears while it should be cooling.

**When the best choice depends on the answer, guess the answer and then choose.**
