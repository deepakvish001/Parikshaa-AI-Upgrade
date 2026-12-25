## Problem

**How do you find the stops around a point while stops open and close?**

```text
Input   Output
5       25 25 10
1 10    -1 -1 40
1 25    3
1 40
3 18
3 45
```

The open stops are 10, 25, 40. At 18 both forward questions give 25 and the stop behind is 10. At 45 the two iterators are `end()`, and one step back from there is 40.

## Understand The Problem

- `hereOrAhead` counts a stop exactly at `x`; `ahead` and `behind` do not.
- A missing answer is `-1`, never a read from `end()`.

> **Note:** opening twice and closing once leaves the stop closed.

## Coming Up With The Solution

### Example 1: standing on a stop

Open 2, 6 and 9, and stand at 6. `lower_bound(6)` points at 6, so `hereOrAhead` is 6. `upper_bound(6)` points at 9, so `ahead` is 9. One step before `lower_bound(6)` is 2, so `behind` is 2.

**Why this example?** only when `x` is itself a stop do the two bounds differ.

### Brute force

Look at every stop for every passenger. With 40000 stops and 40000 passengers that is more than a thousand million checks.

### Optimal

A `set` is a sorted tree. Its member functions `lower_bound` and `upper_bound` walk from the root to the answer in about 16 steps. `lower_bound` stops at the first value not less than `x`, so the value just before it is the largest one smaller than `x`; step back with `prev`, but only if the iterator is not `begin()`. When the answer does not exist the iterator is `end()`, which must not be read.

## Writing The Solution

Make one `Route`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(d).

Common mistake: calling `std::lower_bound(s.begin(), s.end(), x)`. It gives the right value but moves one node at a time.

**For an ordered set, ask the set itself for its bounds.**
