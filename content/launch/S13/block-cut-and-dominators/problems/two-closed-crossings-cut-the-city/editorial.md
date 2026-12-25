## Problem

**Count the pairs of crossings whose closing cuts every route from crossing 1 to crossing n.**

```text
Input   Output
8 9     7
1 2
2 3
3 4
4 8
1 5
5 6
6 7
7 8
2 6
```

No crossing is enough alone. A pair needs one crossing of 2, 3, 4 and one of 5, 6, 7. The road from 2 to 6 saves the city when 5 is closed with 3 or 4, so 9 - 2 = 7 pairs work.

## Understand The Problem

- The depot and the airport are never part of a pair.
- If one crossing is enough alone, every pair with it counts.
- A crossing that lies on no route can still be part of such a pair.

> **Note:** With a direct road from 1 to n nothing can cut the city.

## Coming Up With The Solution

### Example 1: a double part between two single crossings

Take the roads 1-2, 2-3, 2-4, 3-5, 4-5, 5-6. Crossings 2 and 5 are enough alone. They give 2 · 2 + 1 = 5 pairs. The pair 3, 4 cuts the part between them, so the answer is 6.

**Why this example?** Pairs of the second kind exist even when some crossings are enough alone.

### Brute force

Close all pairs. That is 450 million searches.

### Optimal

Send one route and walk along it: a crossing that nothing goes around is enough alone. Count its pairs and make it unbreakable. Then send two routes P and Q. If a third fits, stop. For each place on P, a growing search finds the last place on Q that buses still reach, so Q must be cut there or later. Do the same from Q. The limits only grow, so two pointers count all pairs.

## Writing The Solution

Read the input, call `closingPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-closed-crossings-cut-the-c-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: using the limit from P to Q only.

**Two-vertex cuts are pairs of places on two routes with growing limits.**
