## Problem

**For every entry, find the first and last exit reading it can have in a valid pairing.**

```text
Input   Output
3 2 6   1 2
1 2 3   1 2
4 5 9   3 3
```

The stays of the in-order pairing are 3, 3 and 6, all inside 2 to 6. Entries 1 and 2 can swap. Entry 3 cannot move left.

## Understand The Problem

- Every exit is used by exactly one bag.
- One forced pair changes what the others can take.
- `-1` is printed once, not for every entry.

> **Note:** All windows have the same length, so whoever went in first also has the earlier window.

## Coming Up With The Solution

### Example 1: a chain that breaks

Take a = 2, b = 4, entries 1, 2, 6 and exits 4, 5, 8. Entry 1 may take index 2, because entry 2 still stays 2 seconds with exit 4. It cannot take index 3, since exit 8 is 7 seconds after it.

**Why this example?** It shows both limits: the own stay of the moved bag, and the stays of the bags it pushes.

### Brute force

Trying all pairings grows like n factorial. Even testing every pair of entry and exit needs billions of checks for 60000 bags.

### Optimal

Since windows are ordered, pairing in order works if anything does. Give exit j to entry i with j after i and pair the rest in order: entries i+1 to j each take one exit earlier. Each of them needs that exit to be at least a seconds after it. So walk from the back and store how far this chain reaches. Do the mirror pass for earlier exits with the limit b. Then cut both ends by the own window of entry i, using binary search.

## Writing The Solution

Read the input, call `possibleReadings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:xray-tunnel-which-reading-is-m-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking every exit inside the own window of a bag, without asking what happens to the bags that lose their place.

**When windows have equal length, forcing one pair only shifts a block by one.**
