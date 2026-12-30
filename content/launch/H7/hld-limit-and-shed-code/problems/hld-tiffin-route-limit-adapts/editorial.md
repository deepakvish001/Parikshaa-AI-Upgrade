## Problem

**Move the number of calls that may be open at once, using only how long the answers take.**

```text
Input       Output
14          a sent
2 4 10 50   b sent
ask 0 a     c refused
ask 0 b     d sent
ask 1 c     e sent
back 5 a    f sent
back 6 b    g refused
ask 7 d     h sent
ask 7 e     i refused
ask 7 f
ask 7 g
back 20 d
back 21 e
ask 22 h
ask 22 i
```

2 quick answers raise the limit from 2 to 3. `d` is slow and cuts it back to 2. `e` is slow too, but it comes from the same crowd, so it only frees its place.

## Understand The Problem

- A slow answer is an early sign: the server still works, but calls already wait in a line there.
- The way up is slow and the way down is quick, because too many calls hurt more than too few.
- `low` keeps a little traffic alive, so there are always answers to learn from.

> **Note:** `start` does not need the clock. All that is known about the server comes from `took`.

## Coming Up With The Solution

### Example 1: one trouble, one cut

Take `low` 1, `keep` 50, and say `limit` is 8 with 8 calls open. The server hangs for a moment and all 8 come back slow. The first is a cut: `limit` 4, round 2. The other 7 carry token 1, so they only free their places. Then 4 new calls go out.

**Why this example?** With a cut for each answer the limit would go 4, 2, 1, and after a hiccup of a second the app would crawl for minutes.

### Brute force

Write down all starts and answers, and play the day again before every start. With 2000 lines that is up to 2000 steps for one decision.

### Optimal

Keep the limit, the open calls, the good answers and a round number. A cut adds 1 to the round, and `start` returns the round as the token. In `done`, first work out whether the app was busy, then free the place, then compare the token. Only after that look at `took`. The order matters: an old answer still frees its place.

## Writing The Solution

Make one `Limiter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call and the extra space is O(1).

Common mistake: Letting every quick answer count. At night 1 call at a time is always quick, and the limit climbs to `high` although nobody has tested the server with so many. In the morning the crowd goes out all at once.

**Learn only from answers that say something about the present limit.**
