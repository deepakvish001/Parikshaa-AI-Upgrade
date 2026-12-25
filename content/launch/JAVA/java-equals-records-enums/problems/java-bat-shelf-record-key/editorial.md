## Problem

**Which key and which class count bats by brand and size together?**

```text
Input       Output
4           2
1 mrf 5 2   1
1 mrf 6 1   sold
2 mrf 5     1
3 mrf 5     2
```

Sizes 5 and 6 of the same brand are two entries. The sale takes one bat of size 5, so asking gives 1, and both entries still exist.

## Understand The Problem

- Every request arrives with a freshly built key object, so the map must compare contents, not addresses.
- `kinds()` counts only kinds that have a bat right now.

> **Note:** the failed sale prints the key itself, which a record formats for you.

## Coming Up With The Solution

### Example 1: a shelf that empties

Add 2 bats of `gm` size 3: the map holds one entry with 2. Sell one: it holds 1. Sell again: the count would be 0, so the entry is removed and `kinds()` drops to 0. A third sale finds no entry, changes nothing and prints `no` with the key.

**Why this example?** the zero case decides what the last line says.

### Brute force

Keep a list of kinds and compare brand and size one by one. It is right, but each request may walk the whole list.

### Optimal

Declare `record BatKey(String brand, int size) {}`. Its `equals` and `hashCode` use both parts, so a `HashMap` finds the right entry even through a new object. `merge` adds bats in one step. `sell` reads the count, fails if there is no entry, and removes the entry when the last bat goes, so `size()` of the map is the answer for `kinds()`.

## Writing The Solution

Make one `Shelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(k).

Common mistake: writing a normal class as the key without `equals` and `hashCode`; every lookup then misses, though the program compiles.

**For a small unchanging key, a record is the short and safe choice.**
