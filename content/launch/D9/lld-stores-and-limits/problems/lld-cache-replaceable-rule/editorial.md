## Problem

**Keep values for a limited number of keys, and let an object from outside decide who leaves.**

```text
Input                 Output
9                     -
cache shop 2 recent   -
put shop tea 10       10
put shop dal 90       dal
get shop tea          none
put shop rice 60      -
get shop dal          rice
put shop tea 12       tea oil
put shop oil 150
keys shop
```

Reading `tea` makes `dal` the key unused for longest, so `dal` leaves. The new value for `tea` is a use as well, so `rice` goes next.

## Understand The Problem

- The cache knows values and capacity. The rule knows keys and what happened to them. Neither repeats the other's work.
- `choose` only answers. The key is gone when the cache says `removed`.
- A rule can be right only if it hears of every arrival, use and departure.

> **Note:** The rule is a strategy that also listens, like an observer.

## Coming Up With The Solution

### Example 1: a hostel's shelf for two books

With `LeastUsed`, `atlas` comes in and is read twice: three uses. `novel` comes in: one use. `guide` arrives, and `novel` leaves before `guide` is counted. If `atlas` is taken away and brought back, it has one use, as `guide` has. `guide` is older, so it leaves next.

**Why this example?** It shows the count of a new key, the count of a returning key and the tie in one short run.

### Brute force

Put arrival, last use and count for each key into the cache and choose with an `if` on the rule's name. Every new rule opens the cache again, and the program's own rule has no name there.

### Optimal

Send every departure through one private `drop`, which deletes the value and tells the rule. `evict` is `choose` and then `drop`; `put` and `resize` use it. `setRule` tells the new rule the present keys in order. `LeastRecent` keeps a row and moves used keys to its end; `LeastUsed` keeps uses and last moment.

```text
        Cache  -------------------->  «interface» EvictionRule
   get, put, remove                    added(key), used(key)
   keys, resize, setRule               removed(key), choose()
   - key -> value                        ^    ^    ^    ^
   - capacity                            |    |    |    |
                                         |    |    |  LongestName
                         OldestFirst ----+    |    |  (the program's)
                         - keys in a row      |    |
                         LeastRecent ---------+    |
                         - keys in a row           |
                         LeastUsed ----------------+
                         - key -> uses, last use
```

## Writing The Solution

Make one `Cache`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call, O(c) for choose in LeastUsed and the extra space is O(c).

Common mistake: Storing the new key first and evicting afterwards. With `LeastUsed` the newcomer has the fewest uses and is thrown out at once.

**Whoever decides must hear everything that matters for the decision, and nothing else.**
