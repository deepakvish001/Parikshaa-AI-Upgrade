## Problem

**Lay `1 × k` planks on an `n × m` floor with as few bare squares as possible, and draw it.**

```text
Input   Output
1       ||||||
6 6 4   ||||||
        ||||||
        ||||||
        ----..
        ----..
```

With `n = m = 6` and `k = 4`, the columns take standing planks over 4 rows, and the two rows below take one flat plank each. A 2 by 2 corner stays bare, and no floor does better.

## Understand The Problem

- Each plank is `k` squares in one row or one column.
- The number of bare squares must be the smallest possible.
- Any drawing that splits into whole planks is accepted.

> **Note:** When one side is shorter than `k`, all planks must lie along the other side.

## Coming Up With The Solution

### Example 1: a room where strips are not the best

Take 5 by 5 and `k = 3`. Strips leave a 2 by 2 corner, 4 bare squares. Instead lay two planks along the top left, two standing at the top right, two along the bottom right and two standing at the bottom left, like a windmill. Only the centre square stays bare.

**Why this example?** It shows that the obvious fill can be beaten, and by how much.

### Brute force

Try every square as bare, flat start or standing start. This is exponential and stops at about 30 squares.

### Optimal

Let `r = n mod k` and `s = m mod k`. Colouring square `(i, j)` by `(i + j) mod k` shows that no floor can leave fewer than the smaller of `r*s` and `(k-r)*(k-s)` squares bare. Full strips reach `r*s`. For `r + s > k`, build the windmill in the `(k+r)` by `(k+s)` corner; its hole is `(k-r)` by `(k-s)`. The rest of the room splits into pieces with one side divisible by `k`.

## Writing The Solution

Read the input, call `layPlanks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-planks-fewest-bare-squ-run]]

The time complexity is O(n·m) and the extra space is O(n·m).

Common mistake: believing that the leftover is always `r*s`.

**Four strips turning around a hole can beat straight strips.**
