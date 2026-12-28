## Problem

**Number the markets formed by chains of busy stalls, and give every other stall to its nearest busy one or to nobody.**

```text
Input   Output
1       1
5 1 3   0 0 0 -1 -1
0 0
0 1
1 0
5 5
5 6
```

Only stall 0 is busy; its two neighbours follow it, and the far pair is too small to be a crowd.

## Understand The Problem

- `reach` is included, and a stall counts itself.
- Numbers follow the smallest busy index, not the smallest index of all.
- A quiet stall belongs to one market and never links two.

> **Note:** You never say how many markets there are. The shape is free too: a winding street is one market, which a method that looks for the nearest centre would cut in pieces.

## Coming Up With The Solution

### Example 1: five stalls on a line

Places 0, 1, 2, 3, 9 with reach 1 and crowd 3. Stall 1 sees 0, 1, 2 and stall 2 sees 1, 2, 3: both are busy and close, so they are market 0. Places 0 and 3 are quiet and follow them. Place 9 is alone. Labels: 0 0 0 0 -1.

**Why this example?** All three kinds of stall appear once.

### Brute force

Check all pairs again in every round and lower the numbers until nothing changes. On a street of 8,000 stalls a number walks for thousands of rounds.

### Optimal

Compare squared distances once, in blocks, and store one true or false for each pair. The row counts tell who is busy. From each busy stall without a number send out waves: join the rows of the current wave, keep busy stalls without a number, repeat. Each row is used once. The quiet stalls choose last.

## Writing The Solution

Read the input, call `market_labels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2) simple steps, all inside NumPy and the extra space is O(n^2) bits of truth, one byte each.

Common mistake: Letting quiet stalls join the wave. One stall between two markets would glue them together.

**Busy stalls build the market; quiet ones only stand at its edge.**
