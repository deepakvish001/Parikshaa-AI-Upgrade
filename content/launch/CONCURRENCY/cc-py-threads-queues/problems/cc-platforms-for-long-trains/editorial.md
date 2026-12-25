## Problem

**How can threads take several permits each, in arrival order, without ever getting stuck?**

```text
Input   Output
3 5     1 | 0
a 2     - | 1
a 2     - | 2
a 1     2 3 | 0
d 1     - | 0
d 2
```

Three platforms. Train 1 takes two. Train 2 takes the last one and waits for a second; train 3 queues behind it. After train 1 leaves there are platforms for both.

## Understand The Problem

- Numbers are given to trains in the order of arriving, special ones too.
- The part after `|` counts only trains that are still waiting.
- A special train either gets everything now or leaves with nothing.

> **Note:** a failed try must undo all it did.

## Coming Up With The Solution

### Example 1: two trains holding half

Three platforms are all taken by short trains. Trains 4 and 5 need two each. Without care, one platform frees and train 4 takes it, another frees and train 5 takes it, and now both wait for a second one. With a turnstile, only train 4 collects, gets two and goes in.

**Why this example?** the same platforms are free in both runs, only the order of collecting differs.

### Brute force

Simulate without threads: a free count and a waiting list, serving the front while it fits. It states the rule clearly, but real trains are threads and need something that puts them to sleep.

### Optimal

Let `free` be a semaphore with `k` permits and `turn` a semaphore with one. `enter` holds `turn` while it takes its `w` permits, so at most one train holds a part, and it only waits for departures. The rest queue at `turn` in order. `try_enter` takes `turn` without blocking, collects without blocking, and returns every permit it got if that is not enough. It releases `turn` on both paths. `leave` releases `w` permits without touching `turn`.

## Writing The Solution

Make one `Yard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k) and the extra space is O(q).

Common mistake: letting `leave` or a special train wait for the turnstile, which is held by a train that waits for `leave`.

**When one thread needs many permits, only one thread should be collecting.**
