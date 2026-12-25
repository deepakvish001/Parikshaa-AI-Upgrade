## Problem

**Count the blocks each depot reaches first, when the depots start at different minutes.**

```text
Input   Output
2 4 2   5 2
....
.#..
1 1 0
1 4 1
```

Depot 1 has a head start of one minute. It ties with depot 2 on two blocks and wins them by its smaller number, so the counts are 5 and 2.

## Understand The Problem

- Arrival minute is start minute plus fewest steps around the lakes.
- The earlier arrival wins, then the smaller depot number.
- A depot whose block is taken before it starts owns nothing.

> **Note:** A block that one depot wins lies on a shortest way of that same depot, so ownership can be passed from block to block.

## Coming Up With The Solution

### Example 1: one row of 5 blocks

Depot 1 is at the right end with start 2, depot 2 at the left end with start 0. Depot 2 takes blocks 1, 2 and 3 at minutes 0, 1, 2. Depot 1 takes block 5 at minute 2 and block 4 at minute 3, while depot 2 would reach block 4 at minute 3 too. The smaller number, depot 1, gets it.

**Why this example?** It shows both a late start and a tie.

### Brute force

Search from every depot and keep the best pair for each block. With 20000 depots and 100000 blocks that is 2 billion steps.

### Optimal

Sort depots by start minute. Keep the blocks reached in the current minute. Each step, offer their free neighbours to their owners for the next minute, then offer each depot that starts at that minute its own block. Within one minute the smaller number replaces a bigger one. If nothing is left to grow, jump to the next start minute.

## Writing The Solution

Read the input, call `serveCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:depots-open-at-different-minut-run]]

The time complexity is O(R · C + k log k) and the extra space is O(R · C + k).

Common mistake: putting all depots in the queue at the beginning. The queue is then not sorted by arrival minute.

**Sources with delays join the search when the clock reaches them.**
