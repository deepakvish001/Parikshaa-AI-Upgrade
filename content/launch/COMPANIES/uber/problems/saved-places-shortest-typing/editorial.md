## Problem

**For each place, find the fewest typed letters after which it is in the list of at most k.**

```text
Input     Output
4 1       3 4 0 1
park 50
part 40
pan 60
zoo 10
```

`pan` is the best of all, so it needs 0 letters. `park` is second: `p` and `pa` still show `pan`, and `par` shows `park`. `part` must reach its full 4 letters.

## Understand The Problem

- The list before any letter counts: the answer can be 0.
- Only places starting with the typed letters compete.
- The full name can still be beaten by longer names that start with it.

> **Note:** A place is shown when fewer than k better places share the prefix.

## Coming Up With The Solution

### Example 1: a short name under a longer popular one

With k = 2 and places "a" (1), "ab" (9), "ac" (8), the empty list holds "ab" and "ac". After "a" the same two still win, so "a" is never shown: -1.

**Why this example?** It shows that typing the whole name is not enough when longer names are more popular.

### Brute force

For every place and every prefix, scan all places and count the better ones with that prefix. With 50000 places this is billions of letter checks. Even one look at every pair of places is over a billion steps.

### Optimal

Sort places by popularity, then name. Handle them in this order, so every place already handled is better. Each trie node stores how many handled places pass through it. Walk the name; the first node, the root included, with a count below k gives the answer. Then add one along the whole path.

## Writing The Solution

Read the input, call `lettersNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:saved-places-shortest-typing-run]]

The time complexity is O(n log n + total letters) and the extra space is O(total letters).

Common mistake: adding the place to the counters before testing it, so it competes with itself.

**Handle items in priority order and a counter replaces the whole ranking.**
