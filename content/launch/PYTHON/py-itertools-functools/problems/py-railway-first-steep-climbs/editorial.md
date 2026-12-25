## Problem

**Which are the first `k` neighbouring pairs that rise by more than `limit`, and how few readings are needed to find them?**

```text
Input            Output
6 2 2            2 4
1 5 6 10 20 30   1 5
                 6 10
```

The climbs are (1, 5) and (6, 10). The second one needs the reading 10, the fourth, so the readings 20 and 30 are never taken.

## Understand The Problem

- The second number of the first line is how many values left the trolley.
- A rise equal to `limit` is not steep.
- With fewer than `k` climbs the whole stream is read.

> **Note:** a list of all readings gives the right climbs but the wrong count.

## Coming Up With The Solution

### Example 1: stopping in the middle

Take `limit = 1`, `k = 1` and the readings `4 4 8 2`. The first pair (4, 4) does not climb. The next reading gives (4, 8), which rises by 4. That is the one climb wanted, after three readings; the 2 stays on the trolley.

**Why this example?** it shows that the stop happens right after the pair that completes the answer.

### Brute force

Read everything into a list and compare `h[i]` with `h[i - 1]`. The climbs are right and the cost is linear, but up to `100000` readings are paid for even when the second one already settles the answer.

### Optimal

`pairs` keeps one value, the previous reading, and takes one more for each pair it yields. `for previous in stream` also covers the empty stream and the single reading, with no special case. A generator expression keeps the steep pairs, and `islice(climbs, k)` asks for exactly `k` of them: it never asks again after the last one, and for `k = 0` it never asks at all.

## Writing The Solution

Read the input, call `first_climbs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(k).

Common mistake: collecting in a `for` loop and testing `len(found) == k` at the top of the next turn, which has already taken another reading.

**Laziness is kept only if every step between the source and the result is lazy.**
