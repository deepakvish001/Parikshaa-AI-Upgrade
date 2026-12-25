## Problem

**How do you write a lazy stream whose operators stop their source and clean it up exactly once?**

```text
Input                           Output
1 8                             made big starts 0
5                               sub tv starts 1 pushed 0
make big live map 10 filter 2   tv 14
sub tv big                      stop 1
ball 4                          starts 1 pushed 0
ball 3
off tv
off tv
ball 6
count
```

In sample 1 `make` only describes a chain. The subscribe runs the live producer once. 4 passes as 14, 3 becomes 13 and is dropped, and `off` removes the screen from the feed.

## Understand The Problem

- Every subscribe is a fresh run with fresh counters.
- A past producer is synchronous: all its values arrive before `subscribe` has returned.

> **Note:** that is why closing and teardown cannot be one single step.

## Coming Up With The Solution

### Example 1: stopping a loop from below

Take past values 7, 8, 9 and the view `map 1 take 1`. Subscribing goes down to the source, whose loop sends 7. `map` makes 8, `take` passes it and completes. The loop reads `closed` through `map` and `take`, sees `true` and stops. The producer returns its teardown, and it runs at once.

**Why this example?** the source stopped after one value although it never heard of `take`.

### Brute force

Collect every value in an array, then apply map, filter and take to the array. It cannot follow a live feed and it reads all past values even when one is needed.

### Optimal

`subscribe` wraps the observer in a subscriber with its own `closed` flag, and also asks the observer's `closed`. Operators are new observables whose producer subscribes to the old one, passes `closed` upward, and returns `unsubscribe` as teardown. After the producer returns, store the teardown and run it at once if already closed. Keep the `take` counter inside the producer. Each value costs one call per layer.

## Writing The Solution

Make one `Observable`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total values * depth) and the extra space is O(subscribers * depth).

Common mistake: expecting the teardown to exist when `complete()` is called; with a synchronous source it does not yet.

**Closing flows up the chain, and the teardown runs once, early or late.**
