## Problem

**Choose a kind of shard, cut the giant firm, and place all others so that the night, the giant, the growth and the bill are all in order.**

```text
Input
2
{"firms": [39, 8, 4, 4, 2, 1], "kinds": [[36, 5, 60], [80, 4, 200]], "grow_giant": 120, "grow_small": 150, "window_min": 160, "merge_min": 10, "giant_by": 130, "budget": 180}
{"firms": [39, 8, 4, 4, 2, 1], "kinds": [[36, 5, 60], [80, 4, 200]], "grow_giant": 120, "grow_small": 150, "window_min": 160, "merge_min": 40, "giant_by": 130, "budget": 1000}

Output
{"kind": 0, "shards": [[0, 1], [0, 2, 3], [4, 5]]}
night:ok giant:ok room:ok cost:ok
null
no design
```

The third shard is there for only 3 blocks. No other way to cut the giant saves it.

## Understand The Problem

- More pieces make the giant's work shorter and its merge longer. So neither 1 nor the most is always right.
- The room beside a piece is worth money: small firms there need no shard of their own.
- `night` counts today's blocks, `room` counts those of next year.

> **Note:** Packing things of any size is a hard search. Here every small size divides the next, and that makes it easy.

## Coming Up With The Solution

### Example 1: slots of 4

Two shards have 10 and 7 free blocks. In slots of 4 that is 2 + 1 = 3. Put a firm of 8 on the first: 2 and 7 are left, 0 + 1 = 1 slot. A firm of 8 always takes exactly 2 slots of 4, wherever it goes.

**Why this example?** So the place of a bigger firm never matters to the smaller ones, as long as the bigger ones go first. Put 3 firms of 1 on the first shard before it, and 7 and 7 are left: no place for a firm of 8.

### Brute force

Every firm can go on every shard: 20 firms on 5 shards are about 95 million million ways.

### Optimal

Loop over the kinds and over the pieces from 1 up. Drop the numbers of pieces that miss `giant_by`. For the others work out the free blocks of a shard with a piece and of one without, as the smaller of what `night` and `room` leave. All small firms grow alike, so one number a shard is enough. Take as many shards as the budget pays for and place the firms, biggest first. If one finds no room, no placement with this kind and these pieces exists.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(kinds · shards² · firms) and the extra space is O(shards + firms).

Common mistake: Giving the giant shards of its own because it is special. Its pieces rarely fill a shard, and the empty rest is paid every month.

**Split the one giant, pack the many small beside it, and measure both by next year's size.**
