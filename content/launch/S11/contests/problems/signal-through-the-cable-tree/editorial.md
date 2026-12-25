## Problem

**Follow signals along tree paths with a ceiling and a floor, while cable effects change.**

```text
Input     Output
4 3 10    4
1 2 2     -1
-6 5 -3
2 3 4 2
1 4 -12
2 3 4 2
```

The first signal gets 7 and then 4. After the second cable becomes -12, the same trip drops below 0.

## Understand The Problem

- The order of cables matters because of the ceiling and the floor.
- A lost signal stays lost, whatever boosts come later.
- A change touches one cable only.

> **Note:** The path climbs from `u` to the common ancestor and then goes down, so both directions of a chain are needed.

## Coming Up With The Solution

### Example 1: a cut in the middle

Take `C = 10`, start 9 and effects 5 then -7. After the first cable the strength is cut to 10, so the end is 3. The sum -2 alone would say 7. For the same stretch `S = -2`, `lo = -2` and `hi = 5`, and `min(9 - 2, 10 - 2 - 5)` gives 3.

**Why this example?** It shows that the total is not enough and the highest running sum is needed.

### Brute force

Walk the path cable by cable. A long line with 20000 requests needs about 400 million steps.

### Optimal

For a stretch keep `S`, `lo`, `hi` and the largest fall from an earlier running sum to a later one. A start `x` survives exactly when `x + lo >= 0` and the fall is at most `C`, and then ends at `min(x + S, C + S - hi)`. Two stretches join in constant time. Number the dishes by heavy chains, keep one segment tree for going down and one for going up, and pass `x` through the pieces in travel order. No joining is needed during a request.

## Writing The Solution

Read the input, call `sendSignals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:signal-through-the-cable-tree-run]]

The time complexity is O((n + q · log n) · log n) and the extra space is O(n).

Common mistake: reading the upward part of the path with the downward summary.

**When a segment is not symmetric, keep it for both directions.**
