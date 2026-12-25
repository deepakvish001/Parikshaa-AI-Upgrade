## Problem

**How do you keep a shelf of different sized jars, always throwing out the one unused for longest?**

```text
Input            Output
6                -
2 2              -
put 1 rice 5 1   5
put 1 dal 7 1    dal
get 1 rice       -1
put 1 jam 9 1    5
get 1 dal
get 1 rice
```

After `get 1 rice` the order from old to new is `dal`, `rice`. There is no room for `jam`, so `dal` is removed.

## Understand The Problem

- `get` and `put` count as use, `peek` does not.
- The room is counted in units, so one `put` may remove several jars.

> **Note:** take the old jar of the same name off before making room.

## Coming Up With The Solution

### Example 1: a big jar arrives

A shelf of 6 units holds `x` (2), `y` (2), `z` (2), oldest first. `get x` gives the order `y, z, x`. A jar of 3 units removes `y`, then `z`; now 2 units are used and it fits.

**Why this example?** it needs two removals and depends on the refresh.

### Brute force

An array with a last-used time per jar, searched for the oldest and summed on every `put`. With tens of thousands of jars each operation walks them all.

### Optimal

A `Map` keeps keys in the order they were set. Refresh by `delete` and `set`, so the first key is the one to evict. Keep `used` as a running total. For `put`, remove the old jar, stop if the new one can never fit, then evict from the front while it does not fit.

## Writing The Solution

Make one `ShelfCache`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: evicting only one jar, or letting a repeated `put` keep the old place.

**A `Map` plus a running total is a whole LRU cache.**
