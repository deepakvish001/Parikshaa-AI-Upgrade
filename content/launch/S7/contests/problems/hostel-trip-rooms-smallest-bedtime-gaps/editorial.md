## Problem

**Cut the line into rooms of 2 or 3 neighbours so that the sum of (latest minus earliest) is smallest.**

```text
Input            Output
5                58
20 50 52 53 80
```

With five students there is one room of 2 and one of 3. Putting the pair first costs 58, and putting the three first costs 59.

## Understand The Problem

- A room is a block of neighbours in the line, so only the cut places are chosen.
- The trouble of a room depends only on its largest and smallest time.
- Only one student cannot be placed, so `-1` is needed only for `n = 1`.

> **Note:** Every n from 2 upward can be written as a sum of 2s and 3s.

## Coming Up With The Solution

### Example 1: six students

Take times 7, 7, 30, 31, 31, 60. best[0] = 0 and best[1] is impossible. best[2] = 0. best[3] = 23, one room of three. best[4] = 1, two pairs. best[5] = the cheaper of best[3] + 0 and best[2] + 1, which is 1. best[6] = the cheaper of best[4] + 29 = 30 and best[3] + 29 = 52, so it is 30.

**Why this example?** The cheapest choice for a room depends on what it leaves behind, and the table shows both choices at every length.

### Brute force

Try 2 or 3 for the first room, then solve the rest in the same way. The number of ways grows exponentially, so this is hopeless for 100000 students.

### Optimal

Look at the last room. It holds students `i-1, i` or `i-2, i-1, i`. Before it stands a shorter line whose best answer we already know. So `best[i]` is the smaller of `best[i-2]` plus the pair's trouble and `best[i-3]` plus the three's trouble. Fill the table from left to right.

## Writing The Solution

Read the input, call `tripRooms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-trip-rooms-smallest-bed-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: choosing each room greedily from the left. A cheap room now can force an expensive one later. Also keep the totals in 64 bits.

**When a line is cut into short blocks, ask what the last block is.**
