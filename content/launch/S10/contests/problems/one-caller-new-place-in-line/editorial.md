## Problem

**Move at most one caller so that neighbouring callers differ in language as few times as possible.**

```text
Input     Output
HHEHHEE   1
```

The blocks of the first line are `HH`, `E`, `HH`, `EE`, so it has 3 switches. The lone `E` sits between two `H` blocks and can join the last block. The two `H` blocks then merge and only 1 switch stays.

## Understand The Problem

- The line is a string of blocks of equal letters.
- The number of switches is the number of blocks minus 1.
- Moving nobody is always allowed.

> **Note:** A move can never remove more than 2 switches, because taking a caller out joins at most two blocks into one.

## Coming Up With The Solution

### Example 1: a short line with a lone caller

Take `HEEHH`. The blocks are `H`, `EE`, `HH`: 2 switches. The first `H` is alone in its block. Put it at the end and the line becomes `EEHHH`, with 1 switch.

**Why this example?** The lone caller sits at an end, so removing it saves only one switch, not two.

### Brute force

Try every caller in every new place and count the switches each time. That is cubic work, hopeless for 200000 callers.

### Optimal

Taking a caller from a block of two or more leaves all blocks in place, so it cannot help. Only a block of exactly one caller can disappear. If it is inside the line, its two neighbours have the same language and merge, which saves 2. The caller must then be put back without a new switch, next to another block of its language. That block exists when there are 4 blocks or more. Otherwise the caller goes to an end and costs 1 switch again. A lone block at an end saves 1 when there are at least 3 blocks. With 1 or 2 blocks nothing can be saved.

## Writing The Solution

Read the input, call `fewestSwitches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-caller-new-place-in-line-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: saving 2 switches for `HEH`. The only `E` has nowhere to join, so the best is 1.

**When one move is allowed, ask which blocks can vanish and where the moved item can land.**
