## Problem

**Build three layers that know nothing of each other, and a client that puts them in the right order.**

```text
Input                 Output
6                     40
set rice 40           40
slow 20               2 1 1 0 0 0 20
client shop 2 5 100
ask shop rice
ask shop rice
counts shop
```

The hit ends at the cache, so the retry and the service never hear of it. The timing is further out and counts it.

## Understand The Problem

- `-1` is the only thing the layers must agree on. The retry acts on it, the cache does not keep it, the timing passes it on.
- All layers get the same `Counts`. No layer has to ask another one for its number.
- An old answer is better than none, but it stays old, so the next call tries again.

> **Note:** Clock and counts are handed in. That is why the program can test the waiting without waiting.

## Coming Up With The Solution

### Example 1: one failure in two orders

A new key, one failure, two tries, 10 ms a call, 5 ms wait. Timing, cache, retry: 1 call, 1 miss, 1 retry, 25 ms. With the retry around the cache it is 2 misses for the same question.

**Why this example?** The caller gets the same answer, only the counts tell which order was built.

### Brute force

One method that looks in the cache, loops, sleeps and measures. The client works, but a timing alone or a retry around a cache means writing it all again.

### Optimal

Each layer does its one duty around `inner.call(key)`. The constructor of `Client` is the only place that knows the order: retry on the service, cache on that, timing outermost.

```text
                «interface» Service: call(key)
     ^            ^           ^           ^            ^
     |            |           |           |            |
  Client        Timing      Cache       Retry       Remote
     |          (inner)    (inner)     (inner)   (the program's)
     |            |           |           |
     |            +-----+-----+-----+-----+
     |                  |           |
     |                  v           v
     |               Counts       Clock
     +---> holds one layer of each, in the right order
```

## Writing The Solution

Make one `Client`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t) for a call, t tries and the extra space is O(k) for k keys.

Common mistake: Choosing the order by feeling. With the retry outside, an old answer also looks like success to it, and the service gets no second try.

**Layers are easy, their order is the design.**
