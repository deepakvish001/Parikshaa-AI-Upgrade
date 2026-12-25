## Problem

**Which wrapper remembers every answer of a two-argument function, so that no pair is computed twice?**

```text
Input   Output
2 1 2   2 6
1 4     2 0
3       1 6
1 2 3
1 2 3
1 3 3
```

The first question visits six pairs. The second asks the same pair, so `fn` does not run. The third visits bigger pairs but finds some smaller ones saved and runs `fn` only six times.

## Understand The Problem

- The second number printed counts real work, so a memory that forgets or recomputes is seen at once.
- There are two batters, so there are two memos, and they must not share anything.

> **Note:** the recursive calls inside `fn` go through `self`, so `self` must be the memoized function.

## Coming Up With The Solution

### Example 1: the same case on two paths

Take the shots 1 and 2 and ask for 4 runs in 3 balls. One path plays 1 then 2, another plays 2 then 1. Both reach the pair "1 ball left, 1 run left". The first path computes it and stores 1 under the key `1,1`; the second path finds the key and returns at once.

**Why this example?** two different orders of shots meet in one smaller case, and only one of them pays for it.

### Brute force

Let `fn` call itself directly. With 7 shots and 60 balls that is about 7 to the power 60 calls, although there are only a few thousand different pairs.

### Optimal

`memoize` creates a `Map` and returns an arrow function that closes over it. That function builds a key such as `12,3`, computes `fn(memo, ...)` only when the map does not have the key, and returns the stored value. Each call of `memoize` creates a new map, so the two batters are separate. Passing `memo` as `self` sends the recursive calls through the memory too.

## Writing The Solution

Read the input, call `memoize`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(balls * runs * k) in total for a batter and the extra space is O(balls * runs).

Common mistake: writing `if (!cache.get(key))`; an answer of 0 looks like "not saved" and is computed again.

**A closure is a private place that stays alive as long as the function that uses it.**
