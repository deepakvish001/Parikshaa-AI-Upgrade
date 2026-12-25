## Problem

**Play the crushing rounds until the shelf stops changing.**

```text
Input   Output
4 3     ...
BCD     .CD
BDC     .DC
AAA     .CD
BCD
```

The row `AAA` is the only run at first. After the fall the first column reads three `B`, which makes the second round.

## Understand The Problem

- A run needs 3 or more equal sweets in one straight line.
- All runs of one round are removed together.
- Empty cells are never part of a run.

> **Note:** The order inside a round matters: mark everything first, remove afterwards.

## Coming Up With The Solution

### Example 1: a tall single column

Take one column `C C D D D C` from top to bottom. Round 1 removes the three `D`. The two `C` above fall onto the last `C`, and round 2 removes all three.

**Why this example?** The second run does not exist at the start. It is born from the fall.

### Brute force

Mark every group of three, then drop sweets one cell at a time until nothing moves. Every drop pass reads the whole shelf, so a tall shelf with long falls costs many passes for one round.

### Optimal

For each row and each column keep the start of the current run. When the letter changes, or the line ends, mark the stretch if its length is 3 or more. Read the same unchanged board for both directions. Then, in each column, walk upwards and copy every unmarked sweet to the next free place from the bottom; fill the rest with dots. Stop when a round marks nothing.

## Writing The Solution

Read the input, call `crush`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-sweet-shelf-crush-and-run]]

The time complexity is O(k · R · C) for k rounds and the extra space is O(R · C).

Common mistake: clearing row runs before looking at the columns, which destroys a run that shares a sweet.

**When things happen together, mark first and change afterwards.**
