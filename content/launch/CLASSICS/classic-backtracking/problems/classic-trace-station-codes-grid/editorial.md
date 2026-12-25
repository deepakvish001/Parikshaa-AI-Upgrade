## Problem

**Say which codes of a list can be spelled along neighbouring cells of a letter board.**

```text
Input   Output
2 3     2
RAI     RAIL
NOL     OAR
3
RAIL
OAR
NIL
```

`RAIL` and `OAR` each follow neighbouring cells. `NIL` fails because no neighbour of `N` is `I`.

## Understand The Problem

- A step goes up, down, left or right.
- A cell is used at most once in one code.
- The output keeps the order of the list.

> **Note:** With up to 3000 codes, the shared beginnings are where time is saved.

## Coming Up With The Solution

### Example 1: two codes with one start

Take codes `KOT` and `KOL`. The search reads `K`, then `O`, only once, and then looks for both `T` and `L` next to that `O`.

**Why this example?** The two codes share two letters, so one walk serves both.

### Brute force

Search the board once for every code. A board full of `A` with hundreds of codes that fail at the last letter costs hundreds of millions of steps.

### Optimal

Put all codes in a trie. Start a walk from every cell. Move to a neighbour only if the current trie node has that letter as a child. Mark the cell while it is on the path and restore it after. When a node ends a code, record it and remove the mark so it is not recorded twice. Delete trie branches that have nothing left, so later walks skip them.

## Writing The Solution

Read the input, call `tracedCodes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-trace-station-codes-gr-run]]

The time complexity is O(total letters + R · C · 3^L) and the extra space is O(total letters).

Common mistake: stopping a walk at a found code. A longer code may continue from there.

**Search for all words together: a trie turns many searches into one.**
