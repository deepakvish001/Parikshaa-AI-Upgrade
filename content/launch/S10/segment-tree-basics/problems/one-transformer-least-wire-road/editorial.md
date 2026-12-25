## Problem

**For a stretch of poles, find the least total wire from one transformer to all their houses, while house counts change.**

```text
Input         Output
5 3           35
1 3 6 10 15   7
2 1 4 1 2
2 1 5
1 3 0
2 2 4
```

The stretch 1 to 5 has 10 houses. The 5th house, counted from the left, is on pole 3 at position 6, and standing there costs 35.

## Understand The Problem

- Every house counts separately, so a pole with many houses pulls harder.
- The transformer may stand anywhere, not only at a pole.
- A pole with 0 houses changes nothing.

> **Note:** Only the order of the poles and the house counts decide the best pole. The distances decide only the cost.

## Coming Up With The Solution

### Example 1: three poles

Take poles at 0, 5 and 20 with 1, 3 and 2 houses. At position 0 the wire is 55. Each metre to the right helps 5 houses and hurts 1, until position 5, where the cost is 35. Past it, 2 houses gain and 4 lose.

**Why this example?** It shows the turning point: the cost falls while fewer than half of the houses are behind you.

### Brute force

Try each pole of the stretch and add all the distances. A full stretch needs 30000 times 30000 steps for one question.

### Optimal

Moving right by one metre changes the cost by (houses behind) minus (houses ahead). So the best place is the first pole where the houses up to it reach half of the stretch, rounded up. Keep one tree of `w` and one of `w · x`. Walk down the first tree for that pole `p`, after adding the houses before `l` to the target. The left part costs `x[p] · W - M` and the right part `M - x[p] · W`, where `W` and `M` are the range sums.

## Writing The Solution

Read the input, call `wireNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-transformer-least-wire-roa-run]]

The time complexity is O(n + q · log n) and the extra space is O(n).

Common mistake: using the average position. The average is pulled by one far pole, but the wire is least at the median.

**A sum of weighted distances is least at the weighted median.**
