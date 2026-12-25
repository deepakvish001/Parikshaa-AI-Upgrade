## Problem

**How do you wrap a slow lookup so that recent answers are reused, within a size limit and a lifetime?**

```text
Input     Output
2 10 6    5 1
s a x 5   5 1
g a x     3 2
s a x 3   2
g a x
t 10
g a x
```

The first call runs `lookup` and stores `5`. The server changes to `3`, but the stored answer is fresh, so the second call still says `5`. At minute 10 the age equals `life`, so the answer is stale.

## Understand The Problem

- The second number in a line counts slow calls, so it shows whether you used the store.
- Age is measured from the minute of the lookup, never from the last use.
- `-1` is returned but never stored.

> **Note:** age decides if an entry is still true, last use decides who leaves first.

## Coming Up With The Solution

### Example 1: room for two

With room for two, ask A, then B, then A again, then C. A and B are stored by their lookups. The second ask for A is a hit, so A is now the most recently used. C needs room, and B has the oldest use, so B leaves and A stays.

**Why this example?** a store that drops the first one inserted would have removed A instead.

### Brute force

Keep a list of entries with their pair, value, saved minute and last use. Search it on every call. With 1000 entries and 20000 calls that is twenty million steps.

### Optimal

The store is a `Map` declared in `remember`, so only the returned function can reach it and every wrapper has its own. A `Map` lists keys in the order they were inserted, so deleting a key and setting it again moves it to the end, and the first key is always the one with the oldest use. Join the two words with a space, which no word contains. Test with `has`, because `0` is a valid value.

## Writing The Solution

Read the input, call `remember`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(cap).

Common mistake: building the key as `shelf + title`, so that `a bc` and `ab c` share one entry.

**A cache is a promise about which old answers are still safe to give.**
