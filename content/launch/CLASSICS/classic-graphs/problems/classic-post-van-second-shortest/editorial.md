## Problem

**Find the smallest route length from office 1 to office n that is strictly longer than the shortest one.**

```text
Input   Output
4 4     8
1 2 2
2 4 3
1 3 4
3 4 4
```

The routes to office 4 have lengths 5, 8, 9 and more. The smallest one above 5 is 8.

## Understand The Problem

- Roads work both ways and may be used again and again.
- Equal lengths count once, so two shortest routes do not help.
- `-1` means office `n` cannot be reached at all.

> **Note:** Because going back is allowed, a longer route exists as soon as any route exists.

## Coming Up With The Solution

### Example 1: a direct road and a two step way

Take 3 offices with roads 1-3 of length 7, 1-2 of length 2 and 2-3 of length 2. Office 3 first gets 7. Later the way through office 2 gives 4. The old 7 must not be lost: it becomes the second length. Going to 2 and back first gives 8, which is longer than 7.

**Why this example?** It shows that a length found first can end up as the second one.

### Brute force

Keep the two smallest lengths of every office and go over all roads until nothing changes. A line of 20000 offices needs thousands of rounds over 20000 roads, hundreds of millions of steps.

### Optimal

A second best route to an office is a best or second best route to a neighbour plus one road. So two numbers per office are enough. Take lengths from a priority queue in rising order. If the new total is below the best, the old best moves to second. If it is strictly between the two, it becomes second. Both are pushed. An entry larger than the second length of its office is out of date and is skipped.

## Writing The Solution

Read the input, call `secondRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-post-van-second-shorte-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: letting a total equal to the best become the second length. The answer must be strictly longer.

**For the k-th best path, keep k values per node instead of one.**
