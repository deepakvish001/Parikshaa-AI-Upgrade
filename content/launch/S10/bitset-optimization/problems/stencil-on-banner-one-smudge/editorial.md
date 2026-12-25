## Problem

**Count the places where the stencil disagrees with the banner in at most one hole.**

```text
Input      Output
abdacexy   2 1
3
a
bc
d
```

The banner is abdacexy. Place 1 agrees everywhere and place 4 fails only at the last hole, so the answer is 2 1.

## Understand The Problem

- A hole is a set of letters, not one letter.
- One disagreement is forgiven, two are not.
- Only places where the whole stencil fits count.

> **Note:** Think of one hole and all places, instead of one place and all holes.

## Coming Up With The Solution

### Example 1: a short banner of two letters

Take banner abab and holes a, a. Place 1 shows ab, one disagreement. Place 2 shows ba, one. Place 3 shows ab, one. All three places are good.

**Why this example?** A place can be good without any exact copy of the stencil.

### Brute force

Check each place hole by hole and stop at the second disagreement. On a banner of one repeated letter nothing stops early, about 2 billion comparisons.

### Optimal

Keep a bitset of positions for each letter. For hole j, OR the bitsets of its letters and shift down by j; bit p now says whether place p agrees. A place stays within one disagreement if it was exact, or if it was within one and agrees now. Then keep exact only where it agrees.

## Writing The Solution

Read the input, call `stencilPlaces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stencil-on-banner-one-smudge-run]]

The time complexity is O((L + m) · |s| / 64), L is the total number of letters in the holes and the extra space is O(26 · |s| / 64).

Common mistake: updating the exact set first. Then the second bitset silently becomes exact matching.

**To allow k mistakes, keep k + 1 bitsets and update from the loosest to the strictest.**
