## Problem

**Add the number of children who can see over every order of the queue.**

```text
Input     Output
4 1       38
2 1 3 3
```

With `k = 1` a child sees only when no child of the same height or taller is ahead. The shares of the 24 orders are 12, 12, 8 and 6, which add to 38.

## Understand The Problem

- `k` is how many equal or taller children ahead are too many.
- Equal heights block each other.
- The answer counts child and order pairs, so it can be much larger than `n!`.

> **Note:** The order is over children, not over heights.

## Coming Up With The Solution

### Example 1: three children with heights 1, 2, 2

Take `k = 1`. A child of height 2 must be before the other 2: half of the 6 orders, so 3 each. The child of height 1 must be first of all three: 2 orders. The sum is 8.

**Why this example?** It has a tie and a short child, the two places where mistakes happen.

### Brute force

Try all `n!` orders. Already with 15 children this is more than a trillion.

### Optimal

Ask for each child in how many orders it sees. Shorter children can stand anywhere and change nothing. Only the order among the `g` children at least as tall matters, and the child takes each of the `g` places equally often. The good places are the first `min(k, g)`. So the child sees in `n!·min(k, g)/g` orders. Sort the heights from tall to short and move a pointer to get every `g`. Use modular inverses for `1/g`.

## Writing The Solution

Read the input, call `totalViewers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jhanki-queue-children-who-see-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting `min(k, g)`, or counting equal heights as not blocking.

**When only a few items matter to one item, look at their relative order alone.**
