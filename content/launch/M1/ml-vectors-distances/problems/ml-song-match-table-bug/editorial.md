## Problem

**Repair a program that makes a table of cosines between two sets of rows.**

```text
Input            Output
1                1.000000 0.800000
2 2 3            0.000000 0.000000
3.00 4.00 0.00   1
0.00 0.00 0.00
6.00 8.00 0.00
0.00 5.00 0.00
```

Listener (3, 4, 0) and song (6, 8, 0) point the same way, so their match is 1. With (0, 5, 0) it is 20 / 25 = 0.8.

## Understand The Problem

- The table has one row for each listener and one column for each song.
- A row of zeros has no direction, and its matches are 0.
- The inputs belong to the caller, so the function may only read them.

> **Note:** A program that runs is not a program that is right. A cosine above 1 is impossible, so it is the best clue here.

## Coming Up With The Solution

### Example 1: one listener against itself

Take one listener (3, 4) and one song (3, 4). Column lengths are 3 and 4, so both rows become (1, 1) and the match is 2. Row lengths are 5, both rows become (0.6, 0.8), and the match is 1.

**Why this example?** The answer must be 1, so the wrong axis shows itself at once.

### Brute force

Work out both lengths again for every pair of a listener and a song. It is right and has no axis to mix up, but it does the same sums many times.

### Optimal

There are two faults. The lengths were summed down the columns, and `axis=1` gives one for each row. `keepdims=True` keeps them as a column, so the division meets the right row. And `/=` wrote into the caller's arrays; a plain division makes new ones. Then one matrix product fills the table.

## Writing The Solution

Read the input, call `match_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · k · d) and the extra space is O((m + k) · d + m · k).

Common mistake: Repairing only what the table shows. The second fault stays hidden until someone uses the stored numbers again.

**One length for each row, and never write into what you were only given to read.**
