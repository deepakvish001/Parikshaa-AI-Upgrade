## Problem

**How can a booked order change its day and still be found in the map?**

```text
Input          Output
4              1
1 asha 5 300   moved
2 1 8          300
3 asha 8       -1
3 asha 5
```

The single order moves from day 5 to day 8. A new key for day 8 finds it, and a key for day 5 finds nothing.

## Understand The Problem

- `move` receives the very object that is the key inside the map.
- The hash code uses the day, so changing the day changes the hash.

> **Note:** the target day may be taken by another order of the same customer, and then nothing changes.

## Coming Up With The Solution

### Example 1: a silent loss

Book `jai` on day 2 with amount 40. The map files the entry by the hash of `jai` and 2. Now call `setDay(9)` alone: the entry is still filed under the old hash. A lookup for day 9 searches another bucket, and a lookup for day 2 reaches the entry but `equals` says the days differ. The order is in the map and nobody can reach it.

**Why this example?** it shows that no exception warns you.

### Brute force

Keep a list and compare every order. Changing a day is then harmless, but each request walks the list, far too slow for 60000 requests.

### Optimal

First check whether a fresh key with the new day is booked. If not, `remove` the old entry while the key still has its old hash, call `setDay`, and `put` it back. Each step is one hash lookup.

## Writing The Solution

Make one `OrderBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: changing the day first and calling `remove` afterwards; the remove looks in the new bucket and does nothing.

**A key should not change; if it must, take it out of the map first.**
