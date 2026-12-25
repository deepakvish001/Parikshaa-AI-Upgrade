## Problem

**How can many threads share slow results so that each key is computed once and different keys never wait for each other?**

```text
Input     Output
2         16 16 7 | 2
3 5 5 2   7 16 28 | 1
3 2 5 9
```

In sample 1 two threads ask for key 5. One of them computes it and the other waits for the same answer, so round 1 counts two calls, one each for 5 and 2.

## Understand The Problem

- A finished result is returned with no new call.
- "In progress" is a third state, between absent and ready.

> **Note:** A map of plain values cannot say that someone is already working.

## Coming Up With The Solution

### Example 1: two threads, one key

Threads A and B ask for key 4. A puts an empty future and gets `null` back, so A is the owner. B's `putIfAbsent` returns that future, and B calls `join()` and sleeps. A calls `slow` with no lock held, then `complete`. B wakes with the same number. A thread asking for key 9 meanwhile makes its own future and is not delayed.

**Why this example?** It shows that waiting happens on one key's future and on nothing shared.

### Brute force

Lock the whole `get` around a `HashMap`. Nothing is computed twice, but one slow key stops every phone, including those asking for figures already known.

### Optimal

Store `CompletableFuture` values. `putIfAbsent` is atomic, so exactly one thread becomes the owner of a key. It computes after the map call has returned, so no part of the map stays held. Everyone else calls `join` on the owner's future. Running the slow work inside `computeIfAbsent` looks neat, but it holds a bin of the map, and a different key that falls in the same bin then waits.

## Writing The Solution

Make one `StatsCache`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * m) and the extra space is O(q * m).

Common mistake: Checking `containsKey` and computing afterwards. Every thread that checks before the first result is stored computes again.

**Put the promise in the map first, and do the slow work outside it.**
