## Problem

**Build a tree with at most 110 members and exactly `K` rounds, for each `K`.**

```text
Input   Output
1       5
7       1 2
        1 3
        1 4
        4 5
```

The line 1, 4, 5 has 3 rounds, and the two extra friends of member 1 bring the total to 7: the empty round, four single pairs and two double pairs.

## Understand The Problem

- A round is a set of friend pairs without a common member.
- The empty round counts, so one member alone has 1 round.
- `K` goes up to `10^18`, so a member has to multiply the count, not just add 1.

> **Note:** You may use fewer than 110 members, and the tree need not be the smallest.

## Coming Up With The Solution

### Example 1: a tree for K = 5

Start with one member: `(x, y) = (1, 1)`. Add a friend: `(2, 1)`. Add a friend and make it the root: `(3, 2)`. Do it again: `(5, 3)`. So 4 members have 5 rounds.

**Why this example?** Each step adds the old `y` to `x`, and we choose which number is the next `y`.

### Brute force

Listing all pairs `(x, y)` that trees can have works for `K` up to about 100 and never ends for `10^18`.

### Optimal

Let `x` be all rounds and `y` those where the root is free. A new friend of the root gives `(x + y, y)`. If that friend becomes the root, we get `(x + y, x)`. Backwards, this is Euclid's algorithm by subtraction on `(K, y)`. It ends at `(1, 1)` exactly when the greatest common divisor is 1, and it needs as many members as the sum of the quotients. Near the golden ratio all first quotients are 1. So try `y` around `K / 1.618`, nearest first, until the sum is at most 110. Then replay the steps from the end.

## Writing The Solution

Read the input, call `friendTrees`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:club-friend-tree-exactly-k-rou-run]]

The time complexity is O(t · w · log K), w is the number of values tried and the extra space is O(1) besides the tree.

Common mistake: trying only one `y`, which may share a factor with `K`.

**Read Euclid's algorithm backwards and it builds things.**
