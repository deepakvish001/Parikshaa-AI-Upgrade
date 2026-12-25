## Problem

**How do you chain steps over an array so that every earlier view stays usable?**

```text
Input           Output
3               mail/2/20 rajdhani/4/30
rajdhani 4 30   rajdhani/4/30 local/1/5 mail/2/20
local 1 5
mail 2 20
4
late 0 10
sort 1 delay
show 2
show 0
```

In sample 1, view 1 is built from view 0 and view 2 from view 1. The first `show` prints the sorted pair. The second shows that view 0 still has all three trains in the order they arrived.

## Understand The Problem

- A view may be used as the source of many later commands.
- The array given by `list()` is reversed and gets an extra train, so it must not be the view's own array.

> **Note:** chaining only needs each method to return an object that has the same methods.

## Coming Up With The Solution

### Example 1: two views from one list

Let view 0 hold delays 30, 5, 20. `sort 0 delay` makes view 1 with 5, 20, 30. `half 0 0` must now keep positions 0 and 2 of view 0, which gives 30 and 20. If sorting had rearranged view 0, it would give 5 and 30 instead. So the sort has to work on a copy.

**Why this example?** the second branch exposes any change made by the first one.

### Brute force

Keep for every view only the steps that made it, and replay them from the first list whenever it is shown. Nothing can get damaged, but the same work is repeated again and again.

### Optimal

`chain(items)` copies the array and returns an object of functions that close over that copy. `where` and `change` use `filter` and `map`, which build new arrays. `sortedBy` copies with `slice` before `sort`. `first` uses `slice(0, k)`. Each passes its new array to `chain`, so the result has all the methods again. `list` returns one more copy.

## Writing The Solution

Read the input, call `chain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n log n) and the extra space is O(q * n).

Common mistake: storing the new array in the same object and returning `this`. It chains nicely, but there is only one view.

**A step that returns a new thing can be branched as often as you like.**
