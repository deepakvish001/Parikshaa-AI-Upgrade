## Problem

**Name every stall crowded, border or noise, and count the stalls that news from one stall can reach.**

```text
Input     Output
2         BCCCCBN 0
7 1 3 0   CCBB 0
0 0
1 0
2 0
3 0
4 0
5 0
9 9
4 5 3 3
0 0
3 4
-3 -4
6 8
```

In case 1 each inner stall sees itself and one on each side, 3 in all. The two ends see 2 but touch a crowded stall. The last stall sees only itself.

## Understand The Problem

- A distance of exactly `eps` is still near.
- The stall itself is part of its count.
- Reaching is not two-way: a crowded stall reaches a border stall, never the other way round.

> **Note:** A border stall can stand between two crowds. It belongs to both circles, yet it does not join them.

## Coming Up With The Solution

### Example 1: five stalls in a row

Stalls at 0, 1, 2, 4, 5 with `eps` 1 and `need` 3. The counts are 2, 3, 2, 2, 2. Only the stall at 1 is crowded, 0 and 2 are at the border, 4 and 5 are noise. From the stall at 1 the news reaches 3 stalls.

**Why this example?** Stalls 4 and 5 have each other, which shows that noise does not mean having no neighbour.

### Brute force

Repeat full passes over all pairs until no new stall hears the news. On a long chain each pass moves only a step, so this takes about n passes of n squared work.

### Optimal

Compute all squared distances at once and compare with `eps * eps`. Row sums give the crowded stalls. A border stall has a crowded one in its row. Then spread from the start: each crowded stall is asked once, and one row of the table answers it.

## Writing The Solution

Read the input, call `read_stalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: Letting a border stall pass the news on. Two crowds that share one border stall would melt into one.

**Count first, then let only crowded stalls carry the reach further.**
