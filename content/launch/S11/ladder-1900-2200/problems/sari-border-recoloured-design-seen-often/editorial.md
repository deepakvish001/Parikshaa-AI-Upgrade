## Problem

**Find the longest length whose design, up to renaming colours, starts at `k` places or more.**

```text
Input           Output
7 2             4 1
4 7 4 9 1 9 6
```

The windows at places 1 and 4 both read "first colour, second, first, third". No length 5 window repeats.

## Understand The Problem

- `c[i]` are colour codes; only which knots are equal matters.
- `k` is how many starting places are needed.
- The answer is a length and the first place.

> **Note:** If a design of length `L` appears `k` times, its first `L-1` knots do too. So the answer can be binary searched.

## Coming Up With The Solution

### Example 1: the distance code

For `5 8 5 5` write, at each knot, how far back the same colour was last seen: `0 0 2 1`. For `9 4 9 9` the list is `0 0 2 1` again, so the two are one design.

**Why this example?** It shows that the list forgets the names and keeps only the repeats.

### Brute force

Rename every window from scratch and count. One length costs about `n` times `L`, and `L` can be in the thousands, so it is too slow.

### Optimal

Binary search `L`. Encode knot `i` as the distance to its previous use if that use is inside the window, else 0. Slide the window with a polynomial hash. When knot `left` leaves, its own entry is already 0, and only the next knot of the same colour changes from its distance to 0: subtract that term. Then add the new last entry. Count equal hashes and take the first window with count at least `k`.

## Writing The Solution

Read the input, call `longestDesign`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sari-border-recoloured-design-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting that a previous use outside the window must count as 0.

**To compare shapes, hash the distances between repeats, not the symbols.**
