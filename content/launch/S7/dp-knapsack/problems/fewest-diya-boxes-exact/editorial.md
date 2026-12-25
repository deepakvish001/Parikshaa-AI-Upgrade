## Problem

**Make exactly `x` from box sizes, any number of each, using the fewest boxes.**

```text
Input     Output
4 10      2
6 1 5 9
```

5 + 5 = 10 needs 2 boxes. No single box holds 10, so 2 is the best.

## Understand The Problem

- The count must be exactly `x`, not more.
- A kind of box can be taken many times.
- When no mix of boxes gives `x`, print -1.

> **Note:** Some totals cannot be made at all, so the table needs a value that means impossible.

## Coming Up With The Solution

### Example 1: boxes of 3 and 7 for 13 diyas

Start with 0 boxes for count 0. With size 3, counts 3, 6, 9 and 12 get 1, 2, 3 and 4 boxes. Add size 7: count 7 gets 1, count 10 gets 2 (7 + 3), and count 13 gets `fewest[6] + 1` = 3, since 7 + 3 + 3 = 13.

**Why this example?** Using two boxes of 7 is too much, and one box of 7 must be followed by two boxes of 3.

### Brute force

Make every total reachable with 1 box, then with 2 boxes, and so on. The work grows very fast when the sets become large.

### Optimal

Let `fewest[c]` be the smallest number of boxes for exactly `c` diyas. Set `fewest[0]` to 0 and the rest to a large value. For each size `s`, walk `c` from `s` to `x` upwards and keep the smaller of `fewest[c]` and `fewest[c - s] + 1`. A large value left at `x` means -1.

## Writing The Solution

Read the input, call `fewestBoxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-diya-boxes-exact-run]]

The time complexity is O(n · x) and the extra space is O(x).

Common mistake: always taking the biggest box that fits. With sizes 5 and 3 and `x = 9` this stops at 4 diyas left, although 3 + 3 + 3 works.

**For fewest pieces, try every last piece and keep the smallest.**
