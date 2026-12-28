## Problem

**Give each kind a weight that falls as its count rises, and measure the mistakes with those weights.**

```text
Input         Output
1             0.750000 1.500000
6 2           0.375000
0 0 0 0 1 1
0 0 1 0 0 1
```

The four photos of kind 0 weigh 0.75 each and the two of kind 1 weigh 1.5 each, so both kinds hold 3 points. The wrong ones hold 2.25 of 6.

## Understand The Problem

- $P$ counts only the kinds found in the truth, not all `k`.
- A photo is weighed by its true kind, whatever the guess was.
- The weights of all photos add up to $n$.

> **Note:** A learning program can use the same weights in its loss. A mistake on a rare kind then pulls as hard as many mistakes on a common one.

## Coming Up With The Solution

### Example 1: ten leaves in a tray

Of 10 leaves 8 are healthy and 2 have rust. The weights are 10 / (2 · 8) = 0.625 and 10 / (2 · 2) = 2.5. A lazy program says healthy each time. Its plain share of mistakes is 0.2, but the weighted one is 2 · 2.5 / 10 = 0.5.

**Why this example?** The same lazy answer looks fine in one number and as bad as a coin in the other.

### Brute force

Walk through all photos once for each kind to count it. With 100,000 photos and 50 kinds that is 5 million slow Python steps.

### Optimal

`np.bincount` with `minlength=k` counts all kinds at once and keeps a place for the missing ones. A mask of counts above 0 gives $P$ and avoids dividing by 0. Indexing the weights with the truth gives one weight a photo, and a second mask picks the wrong photos.

## Writing The Solution

Read the input, call `fair_mistakes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + k) and the extra space is O(n + k).

Common mistake: Dividing by `k` when some kinds are missing. The weights then no longer add up to $n$. Leaving out `minlength` is close behind: the array comes out too short.

**Divide by the count, and each class speaks with the same voice.**
