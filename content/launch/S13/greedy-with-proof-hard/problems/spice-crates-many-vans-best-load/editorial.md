## Problem

**Load crates of nested sizes into several vans and earn as much as possible.**

```text
Input    Output
2 3 2    29
2 6
1 4 4
2 13 1
2 10 1
9 7
```

The vans give one place of 2 kg and two of 6 kg. One small crate takes the small place. The other three make a bundle worth 12, which beats the crate worth 10. The sum is 4 + 13 + 12 = 29.

## Understand The Problem

- Every size divides the next one.
- A van's limit is its own, so rooms of two vans cannot be joined.
- `c` can be a million, so equal crates must stay together.

> **Note:** Crates earn at least 1 rupee, so an empty place is never better than a filled one.

## Coming Up With The Solution

### Example 1: a bundle that is not full

Sizes 2 and 8, one van of 8 kg. There are three small crates worth 6 each and a big one worth 17. There is one big place and no small one. The small crates make a bundle worth 18, with room left in it. It beats 17, so the answer is 18.

**Why this example?** A bundle may stay partly empty and still win.

### Brute force

Trying every van for every crate is exponential, even for a few dozen crates.

### Optimal

In any packing we can move crates inside a van so that it matches the places from the biggest size down, because sizes divide each other. A smallest place can hold only smallest crates, so by exchange it gets the best of them. The rest go into bigger places. Swapping crates between bundles lets us fill them best first. A bundle then behaves like a crate of the next size. Go on size by size, and keep runs of equal value with a count.

## Writing The Solution

Read the input, call `bestLoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spice-crates-many-vans-best-lo-run]]

The time complexity is O(z · (n + m) log n) and the extra space is O(n + m).

Common mistake: Closing a bundle when the kind changes. The next kind must fill it up.

**When sizes divide each other, solve the smallest size and lift the rest.**
