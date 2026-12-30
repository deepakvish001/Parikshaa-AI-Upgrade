## Problem

**Share partitions evenly after workers came or went, and leave as many as possible where they are.**

```text
Input                                                Output
2                                                    moves 2 counts 3 3
asha bilal | asha bilal chitra asha bilal chitra     moves 2 counts 2 2 2
asha bilal devi | asha bilal bilal asha bilal asha
```

`chitra` had 2 partitions and is gone, so 2 moves cannot be avoided, and 2 are enough. `devi` needs 2 for balance, so 2 must move to her.

## Understand The Problem

- A move has a price: the new worker loads the past of that partition while its readings wait.
- Balance fixes the counts: with 11 partitions and 4 workers they are 3, 3, 3 and 2.
- It does not fix who gets which count, and that is where moves are saved.

> **Note:** A partition without a present worker is always a move, whatever you do.

## Coming Up With The Solution

### Example 1: who gets the larger count

5 partitions, `asha` holds 1, `bilal` holds 3 and 1 lies with nobody. The counts are 3 and 2. If `asha` gets 3, `bilal` gives one away: 2 moves. If `bilal` keeps 3, only the partition of nobody moves: 1 move.

**Why this example?** Both ends are balanced, but one costs double.

### Brute force

Try each possible list. With 3 workers and 7 partitions these are 2187, with 50 workers and 300 partitions nobody lives long enough.

### Optimal

A worker that held `h` and now gets count `c` keeps at most the smaller of the two. A larger count helps only a worker that holds more than the small count, so sort by the number held and give the larger counts to the first. Then walk through `old` once: each worker keeps partitions until its count is full. What is left is exactly as many as the free places, so hand it out in any order.

## Writing The Solution

Read the input, call `share`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p + w log w) and the extra space is O(p + w).

Common mistake: Dealing partition `p` to worker `p` modulo the number of workers. It is balanced and short, but when one worker joins, nearly every partition changes hands and the whole group stops to load.

**First decide how many each one gets, then let everyone keep what fits.**
