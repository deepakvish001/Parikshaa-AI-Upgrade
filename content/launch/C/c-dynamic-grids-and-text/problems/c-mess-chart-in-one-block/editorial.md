## Problem

**How do you find a day and a player inside a chart that is one long block?**

```text
Input      Output
2 3 4      15
1 2 3      9
4 5 6      14
2 1        1 2 3 14 5 6
3 2
1 1 0 10
4 3
```

The block is `1 2 3 4 5 6`. Day 1 starts at place 3, so it is `4 5 6`. Player 2 sits at places 2 and 5. The add lands on place `1 * 3 + 0`.

## Understand The Problem

- The block is filled day after day, so the players of one day are neighbours.
- `cell` returns an address, so the program can change the number through it.

> **Note:** the block knows nothing about rows; your index formula gives it its shape.

## Coming Up With The Solution

### Example 1: a chart of 3 days and 2 players

Take the block `4 1 7 2 9 3` with `c = 2`. Day 2 begins after two days of two numbers, at place 4, so it holds `9 3` and totals 12. Player 1 is at places 1, 3 and 5, holding 1, 2 and 3, and totals 6. Each step for a player jumps `c` places.

**Why this example?** there are more days than players, so mixing up rows and columns would be seen.

### Brute force

For every total walk all `r * c` places and check which belong to the day or player. With 40000 places and 2000 queries that is up to 80000000 checks.

### Optimal

One `calloc` of `r * c` gives a zeroed block. Every earlier day uses `c` places, so day `d` starts at `d * c` and player `p` is `p` places further. A day total reads `c` neighbours. A player total starts at `p` and moves `c` places, `r` times. One `free` releases it all.

## Writing The Solution

Read the input, call `cell`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r * c + q * (r + c)) and the extra space is O(r * c).

Common mistake: multiplying by the number of rows instead of the number of columns.

**In one block, the index is the row times the row length, plus the column.**
