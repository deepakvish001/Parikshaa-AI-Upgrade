## Problem

**Run a recurrent cell over rows of very different lengths, touching at each step only the rows that still have a word.**

```text
Input     Output
1         1 3 0 2
4 1 1     3 3 2 2
1 3 0 3   7 1 4 0 2 5 3 6
2         5
1         0.964028
0         0.566270
0         0.000000
0         0.642015
1
0
1
1
0
```

Three rows are live at step 0 and two at steps 1 and 2, so 7 row-steps replace the 12 of a padded table.

## Understand The Problem

- `order` tells which original row stands at each sorted place.
- `sizes` never rises, and its sum is the number of words.
- Empty rows are never live, but a padded run would still pay for them.

> **Note:** Deep learning libraries store a packed batch in this very form: the data in step order and the size of each step.

## Coming Up With The Solution

### Example 1: three short lines

Lengths 1, 3, 2 give the order 1, 2, 0 and the sizes 3, 2, 1. Row 0 starts at word 0, row 1 at 1, row 2 at 4. Step 0 takes words 1, 4, 0, step 1 takes 2, 5, step 2 takes 3. Padding costs 9, packing 6: 3 saved.

**Why this example?** Here the order does not undo itself, so sending the states back the wrong way shows at once.

### Brute force

Scan all rows at every step and run each row alone. With 3,000 rows and 20,000 steps that is 60 million looks before any real work.

### Optimal

After a stable sort, the live rows of a step are a prefix, so one count is enough. Keep the states in sorted order and update only that prefix. The word for sorted row r at step s is its start plus s. A finished row stays below the prefix with its final state. At the end write the state at sorted place r into row `order[r]`.

## Writing The Solution

Read the input, call `shrinking_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S H (D + H) + N log N) and the extra space is O(S H).

Common mistake: Taking `h[order]` for the way back. That sorts a second time; you need to write into `order`, not read from it.

**Sort so the live rows are always on top, and remember who stood where.**
