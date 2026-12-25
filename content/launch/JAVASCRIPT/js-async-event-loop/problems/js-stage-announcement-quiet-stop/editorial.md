## Problem

**How do you pass on a stream's values but give up when one answer takes too long?**

```text
Input    Output
2 10     got 7@4,8@44 ; done 54 ; returns 1 ; timers 0
2 0      got 5@3 ; error 5 ; returns 0 ; timers 0
4 7 30
10 8 0
hang 0
1 0
3 5 0
err 2
```

In the first stream the reader keeps `7` for 30, and the clock of the next ask starts only after that. `8` arrives exactly at the limit, so it is yielded. The third ask never answers, so the generator finishes 10 later and closes the source.

## Understand The Problem

- The limit belongs to one ask, not to the whole stream.
- There are four ways out: done, error, silence, and a reader who leaves.

> **Note:** the source is closed only when it did not end by itself.

## Coming Up With The Solution

### Example 1: a reader who goes early

Limit 20. The first ask is answered after 6 with `40`; the timer of 20 is cleared and `40` is yielded. The reader breaks the loop. The generator is paused at `yield`, so breaking runs its `finally` blocks. The source is still open, so `return()` is called once.

**Why this example?** the reader's `break` reaches the generator only through `finally`.

### Brute force

Without promises you could add up the delays by hand and compare each with the limit. That only predicts the answers; a real program cannot know a delay before it has passed, so it needs a timer that competes with the answer.

### Optimal

Each time around the loop, make a promise that resolves after `ms` on the given clock and race it with `source.next()`. `Promise.race` settles with whichever comes first, and a rejection from the source passes through it. Clear the timer in a `finally`, so success and error both clean up. Remember whether the source ended itself; an outer `finally` calls `return()` if it did not. Because the loop only continues when the reader asks again, the holding time is never counted.

## Writing The Solution

Read the input, call `untilQuiet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total values) and the extra space is O(1).

Common mistake: starting one timer before the loop. It passes short streams and cuts long but lively ones.

**One ask, one timer, and every exit goes through `finally`.**
