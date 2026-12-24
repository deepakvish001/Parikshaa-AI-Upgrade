## Problem

**For each place, find the fewest typed letters after which the display shows it, or -1.**

```text
Input      Output
4          3 0 2 -1
pune 50
puri 80
patna 30
pur 20
```

`puri` has the most tickets, so it shows with 0 letters. `pur` is beaten by `puri` even when all its letters are typed, so it gets -1.

## Understand The Problem

- A suggestion depends only on the typed letters.
- The display can show a place before anything is typed.
- A place is hidden for ever only when a better place starts with its whole name.

> **Note:** The rule "more tickets, then earlier name" puts all places in one fixed order.

## Coming Up With The Solution

### Example 1: a busy place and two quiet ones near it

Take `sonpur 7`, `sagar 4` and `son 2`. With nothing typed, `sonpur` is shown. After `sa`, only `sagar` is left, so `sagar` needs 2. After `son`, `sonpur` still beats `son`, so `son` is never shown.

**Why this example?** One place needs some letters and another is hidden, so both kinds of answer appear.

### Brute force

For every place and every typed length, scan all 20000 places. That is about 5 billion comparisons.

### Optimal

Sort the places from best to worst and insert them into a trie. The first place to create a node is the best one below it, so store it there as the owner. The root belongs to the best place of all. For each name, walk from the root until you meet a node it owns. The number of letters walked is the answer; if the name ends first, print -1.

## Writing The Solution

Read the input, call `lettersNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bus-display-letters-before-sug-run]]

The time complexity is O(n log n + total letters) and the extra space is O(total letters).

Common mistake: breaking ties by the order of the list. Dictionary order of the names decides.

**Insert in order of rank, and every node learns its best word for free.**
