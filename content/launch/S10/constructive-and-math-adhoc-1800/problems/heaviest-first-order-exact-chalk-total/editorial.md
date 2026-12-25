## Problem

**Find the lexicographically largest order of the stones whose chalked numbers add up to `total`.**

```text
Input   Output
5 8     5 4 1 2 3
```

For `5 8` the order is 5, 4, 1, 2, 3. The boy writes 0, 0, 1, 2 and 5, which add up to 8.

## Understand The Problem

- The number on the wall is one less than the smallest weight missing from the pan.
- The last number is always `n`.
- Stones heavier than the missing one change nothing yet.

> **Note:** The smallest total is `n` (stone 1 comes last) and the largest is `n(n+1)/2` (sorted order).

## Coming Up With The Solution

### Example 1: four stones and a total of 6

Take n = 4, total = 6. The last number is 4, so the first three must add up to 2. Stone 4 first: the rest can give 0, 1, 2, which is enough, so place it and write 0. Stone 3 next: after it the rest can give at most 0 and 1, only 1, but 2 is needed. Stone 2 gives 0 now and 2 after stone 1, exactly 2. So the order is 4, 2, 1, 3 and the wall shows 0, 0, 2, 4.

**Why this example?** It shows that the best next stone need not be the heaviest or the lightest one.

### Brute force

Try every order from the largest down and add up the numbers. That is n! orders, so it stops near 10 stones.

### Optimal

While only heavy stones have gone, the unplaced stones are `lo..hi`, with `left` of them, and the current number is `run = lo - 1`. After placing `hi`, the rising order gives the most: `most = (left-1)·run + (left-1)(left-2)/2`. If that is enough, take `hi`. Placing a stone `e` below `hi` gives exactly `e` more, because the run jumps over it `e` steps early. So if the shortfall `e` is less than `left - 1`, the stone `hi - e` is the largest that works, and the rest must go in rising order. Otherwise even the second lightest is not enough, and `lo` goes here.

## Writing The Solution

Read the input, call `heaviestOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:heaviest-first-order-exact-cha-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: choosing only between the two ends, keeping totals in 32 bits, or accepting a total below `n`.

**For the largest order, ask at each place what the rest can still do.**
