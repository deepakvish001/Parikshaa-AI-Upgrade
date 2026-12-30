## Problem

**Make ids that tell the time and the shard by themselves, and use their order to read exactly the rows of a page.**

```text
Input               Output
10                  164
3 2 2               165
slip 10 4           168
slip 10 7           148
slip 10 5           166
slip 9 1            10 2 0
slip 10 1           148 164 rows 2
read 168            165 166 rows 2
page 1 9 10 2 -     none rows 0
page 1 9 10 2 164
page 0 0 99 5 -
```

Three slips of time 10 are in shard 1, with ids 164 to 166. The late slip of time 9 gets 148, so it stands before them without any sorting by us.

## Understand The Problem

- The time on top keeps new ids at the end of every shard.
- `farmer % shards` spreads the morning rush: all shards take slips in the same second.
- `read` finds the shard of an id, so a look-up asks one shard and no table of places is needed.

> **Note:** The sequence number counts for one pair of time and shard. Each shard has its own numbers in the same second.

## Coming Up With The Solution

### Example 1: two borders and a cursor

Take 1 shard bit and 1 sequence bit, so one second is worth 4. For shard 1 from time 3 to 4, the borders are 3 * 4 + 2 = 14 and 4 * 4 + 2 + 1 = 19. If the last page ended with 15, the next scan runs from 16 to 19.

**Why this example?** The upper border needs the highest sequence number, or the last second loses slips. The lower border is the larger one of 14 and 16.

### Brute force

Look at every slip for every page and sort. With 2000 slips a page of 5 rows costs 2000 looks, and page after page the same again.

### Optimal

Pack the three parts with shifts. Keep a count for each pair of time and shard, since a late slip can open an old second again. A page is one scan between two border ids, and `after` moves the lower one up.

## Writing The Solution

Make one `SlipIds`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) to make or read an id, one range scan for a page and the extra space is O(number of different pairs of time and shard).

Common mistake: Remembering only the newest second, as a maker with its own clock may do. Here the time comes from the slip. The first late slip then gets an id that exists, and one of two farmers is not paid.

**Put into the id what every look-up needs, and let its order do the reading.**
