## Problem

**Keep each player on the shard for the score of now, and answer ranks and lists from counts and short reads.**

```text
Input             Output
14                2
0 100 500         asha:620 bilal:480
set asha 620      bilal:480 chandu:130 deepa:90
set bilal 480     3
set chandu 130    bilal:480 chandu:130 asha:95
set deepa 90      3 2 0
set esha 40       none
rank bilal
top 2
around chandu 1
set asha 95
rank asha
top 3
sizes
rank farhan
```

`bilal` is alone on shard 1 above `chandu`, and `asha` on shard 2 is before both, so his rank is 1 + 1 + 0 = 2. After her fall shard 2 is empty and the top starts one shard lower.

## Understand The Problem

- Shards by score stand in the order of the board, so a whole shard is either before a player or after.
- Of a shard that is completely before, only its size matters.
- A window of neighbours can cross a cut, and even several empty shards.

> **Note:** Equal scores share a rank but not a position. `higher` gives the first, `place` the second.

## Coming Up With The Solution

### Example 1: neighbours across two empty shards

Take cuts 0, 10, 20, 30 with `x` 35 and `y` 5. For `around(y, 1)` the shards above hold 1 entry, so `y` has position 1. The window begins at 0 and wants 2 entries: `x` from shard 3, nothing from shards 2 and 1, `y` from shard 0. It read 2 entries, and 3 were allowed.

**Why this example?** Asking only the player's own shard would show `y` alone, although `x` is the next one above.

### Brute force

Sort all players for each question. With 3 crore players that is a full read for every person who opens the board.

### Optimal

Remember each player's score, because it says where the old entry lies. A change is one `drop` and one `put`. The rank adds sizes and one `higher`. One helper, `window`, reads any part of the board, so `top` and `around` have no code of their own for cuts.

## Writing The Solution

Make one `Board`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(shards) shard calls per question and the extra space is O(p).

Common mistake: Treating a fall as a rare case. If only the new shard is written, the old entry stays above, and the player holds two places; every rank below is then 1 too large.

**Cut by score, a board needs counts from the shards above and entries only from where somebody looks.**
