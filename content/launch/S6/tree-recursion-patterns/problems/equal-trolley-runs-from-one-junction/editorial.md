## Problem

**Find the largest total of two equally long downward runs that start at the same junction and go different ways.**

```text
Input                   Output
10                      4
1 2 -1 3 4 5 -1 6 7 8
```

Junction 2 has 3 sections down its left side and 2 down its right side. Both trolleys run 2, for a total of 4.

## Understand The Problem

- Sections are counted, not junctions.
- The two trolleys use different sides of the start junction.
- A trolley may stop before the end of the line.

> **Note:** The longest walk of the tree is not the answer when its two arms differ.

## Coming Up With The Solution

### Example 1: a long arm and a short arm

Take `3 1 4 5 -1 -1 -1 6`. The top junction has a left side 3 sections long (1, 5, 6) and a right side 1 section long (4). The shorter side gives 1, so the offer is 2. Junction 1 has nothing on the right, so it offers 0. The answer is 2.

**Why this example?** The longest walk here has 4 sections, but equal runs allow only 2.

### Brute force

At every junction, list every run length that each side allows and take the largest length found in both. Repeating this for every junction is O(n^2).

### Optimal

If one side reaches `a` sections and the other `b`, a trolley can stop early, so every shorter length is possible too. The best equal length is `min(a, b)`, and the total is twice that. Get each side's reach from a bottom-up walk, record the offer at every junction, and return the longer side plus 1. One visit each gives O(n).

## Writing The Solution

Read the input, call `longestEqualRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:equal-trolley-runs-from-one-ju-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: adding the two sides like a diameter. That lets the trolleys run different distances.

**The same bottom-up walk solves many questions; only the line that records changes.**
