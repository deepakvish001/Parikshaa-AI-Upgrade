## Problem

**Find the longest block of orders whose poles can be connected with at most `budget` metres of cable.**

```text
Input       Output
5 5 8       4 2
1 1 2 2
3 4 2 1
4 5 3 5 2
```

Pole 4 and pole 3 are 10 metres apart, so no block with both fits in 8. Orders 2 to 5 avoid order 1 and need exactly 8 metres.

## Understand The Problem

- Only the lines needed to join the poles of the block are laid.
- A pole named twice needs no extra cable.
- The answer is the size and the first position of the earliest best block.

> **Note:** A block inside a fitting block also fits, so two pointers work.

## Coming Up With The Solution

### Example 1: a star with three arms

Poles 2, 3 and 4 hang from pole 1 with 1 metre each. Orders 2, 3, 2, 4 and budget 2. The first three orders need 2 metres. Adding pole 4 needs 3, so order 1 leaves, then order 2. The best size is 3, starting at 1.

**Why this example?** Pole 2 stays in the set while one of its two orders is still inside, which shows why you count copies.

### Brute force

From every start, add orders one at a time and mark lines. With 40000 orders that is about 800 million blocks.

### Optimal

List the poles of the window by depth-first position. Going around them in that order and back to the first one walks every needed line exactly twice. So the cable is half of the sum of those distances. When a pole `x` enters between `p` and `s`, the sum grows by `d(p,x) + d(x,s) - d(p,s)`, and it drops by the same when `x` leaves. Keep the positions in a Fenwick tree or an ordered set to find `p` and `s`, and count the copies of each pole. Move the left end while the sum is more than twice the budget.

## Writing The Solution

Read the input, call `longestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-run-within-cable-stock-run]]

The time complexity is O((n + m) log n) and the extra space is O(n log n).

Common mistake: removing a pole when only one of its orders leaves the window.

**Twice the joining tree is the round trip in depth-first order.**
