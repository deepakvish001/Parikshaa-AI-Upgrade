## Problem

**How do you hand out the ring times of repeating bells when the list of them has no end?**

```text
Input   Output
2 1 3   2:1 5:2 8:1
2 3     1:1 5:1
5 5     10:1 11:1
1 4
1 3
2 2
1 2
```

Lane 1 rings at 2, 5, 8 from the first bell and at 5, 10 from the second. Minute 5 is one value with count 2. The last request continues with 10 and 11.

## Understand The Problem

- Each lane has its own generator, so taking from one must not move the other.
- A request takes exactly `k` values; the generator does not know `k` in advance.

> **Note:** empty minutes must cost nothing, because a gap can be a thousand million.

## Coming Up With The Solution

### Example 1: two bells that meet

Take bells `(1, 2)` and `(3, 3)`. The heap holds 1 and 3. Pop 1, push 3, and yield `(1, 1)`. Now both entries are 3: pop both, push 5 and 6, and yield `(3, 2)`. The function now sleeps at the `yield` until the caller asks again.

**Why this example?** it shows that equal minutes are collected before the value is handed over.

### Brute force

For every value, look at all bells, work out the first ring of each after the last minute, and take the smallest. It is correct, but touches every bell for every value. Walking minute by minute is far worse: huge gaps make it run for hours.

### Optimal

Keep one entry `(next_time, gap)` per bell in a heap. The smallest time is at the top. Pop every entry with that time, push each back with `time + gap`, count them, and `yield` the pair. The `while True` loop is safe because `yield` stops it until the next value is wanted.

## Writing The Solution

Read the input, call `rings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total rings * log a) and the extra space is O(a).

Common mistake: building the ring times up to some limit into a list; no limit is large enough, and most of the list is never used.

**An endless sequence belongs in a generator, and the taker decides when to stop.**
