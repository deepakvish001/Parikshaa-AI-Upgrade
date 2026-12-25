## Problem

**Count the pairs of slips where one is the other with exactly one more dish.**

```text
Input   Output
4 3     4
A..
AB.
AB.
.B.
```

`AB.` with one dish removed gives `.B.` or `A..`. Both exist once, and there are two `AB.` slips, so there are 4 pairs.

## Understand The Problem

- Position matters: `A.` and `.A` are different slips.
- Equal slips never pair with each other, because no compartment changed.
- Two copies of the bigger slip and three of the smaller one give 6 pairs.

> **Note:** Each pair has one bigger slip, the one with more dishes. If you search only from the bigger slip, you meet every pair exactly once.

## Coming Up With The Solution

### Example 1: copies on both sides

Take `C.`, `C.`, `CD`. From `CD`, removing `C` gives `.D`, which does not exist. Removing `D` gives `C.`, which exists twice. The answer is 2.

**Why this example?** It shows that you must add how many slips have the text, not just ask if it exists.

### Brute force

Compare all pairs of slips. With 100000 slips that is about 5 billion pairs, which is far too slow.

### Optimal

A slip has at most 7 texts below it, one for each dish. First count every text in a hash map. Then take each slip, turn one dish into a dot, look up that text and add its count. Put the dish back and go to the next one. The number of pairs can reach 2.5 billion, so the total needs 64 bits.

## Writing The Solution

Read the input, call `extraDishPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canteen-thali-one-extra-dish-run]]

The time complexity is O(n · k²) and the extra space is O(n · k).

Common mistake: keeping the total in a 32-bit integer, or cutting the dish out of the string so that the other compartments move.

**When the neighbours of a string are few, make them and look them up instead of comparing all pairs.**
