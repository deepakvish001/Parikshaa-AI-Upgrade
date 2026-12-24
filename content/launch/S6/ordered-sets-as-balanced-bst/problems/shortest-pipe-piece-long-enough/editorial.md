## Problem

**Serve each plumber from the shortest piece that is long enough and keep the leftover.**

```text
Input             Output
3 5               80 120 50 -1 20
50 120 80
60 70 40 100 20
```

The store starts as 50, 80, 120. A need of 60 picks 80 and returns 20. Then 70 picks 120 and returns 50, so there are two pieces of 50.

## Understand The Problem

- The store changes after every plumber who is served.
- Two pieces of one length are two separate items.
- A failed request changes nothing.

> **Note:** The printed number is the piece before the cut, not the leftover.

## Coming Up With The Solution

### Example 1: a store of three pieces

Pieces 30, 90, 90 and needs 40, 50, 60. The first need picks a 90 and puts 50 back. The second picks that 50 exactly, and nothing goes back. The third picks the other 90 and puts 30 back.

**Why this example?** It has two equal pieces, one exact cut, and a leftover that is used by the very next plumber.

### Brute force

For each plumber scan every piece and keep the shortest one that is long enough. With 100000 pieces and 100000 plumbers this is about 10^10 steps.

### Optimal

Keep the lengths in a multiset, which stays sorted and allows repeats. The first element not below `L` is the piece wanted. Erase that single element by its iterator and insert `length - L` when it is positive. Java has no multiset, so a TreeMap from length to count does it. Each plumber costs O(log n).

## Writing The Solution

Read the input, call `givePieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shortest-pipe-piece-long-enoug-run]]

The time complexity is O((n + q) log(n + q)) and the extra space is O(n).

Common mistake: in C++, writing `erase(value)` on a multiset. It removes every copy of that length, not one.

**Smallest that fits is a lower bound, and a multiset keeps it true after every cut.**
