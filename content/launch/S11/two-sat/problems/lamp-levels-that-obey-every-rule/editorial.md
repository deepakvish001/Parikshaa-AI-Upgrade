## Problem

**Give every lamp a level from 1 to K so that all sum, difference and "or" rules hold.**

```text
Input       Output
3 3 3       1 2 3
1 1 2 3 0
2 2 3 5 0
3 3 1 2 0
```

The two sum rules force lamp 1 to 1 and lamp 2 to 2, and then lamp 3 is 3.

## Understand The Problem

- Every rule touches exactly two lamps.
- The levels are small: at most 100.
- The "or" rule gives a real choice, so pushing bounds around is not enough.

> **Note:** Without type 4 rules, some cases could be handled by tightening ranges. The "or" rules break that.

## Coming Up With The Solution

### Example 1: one sum rule as thresholds

Take K = 4 and L(a) + L(b) ≤ 5. If a is at least 2, then b is at most 3, so not at least 4. If a is at least 3, b is not at least 3. If a is at least 4, b is not at least 2. Each sentence is one clause between two booleans, and together they mean exactly the sum rule.

**Why this example?** It shows that one numeric rule is just K small "not both" sentences.

### Brute force

Try all K^n lists of levels. With 200 lamps this cannot be done.

### Optimal

Make a boolean for every lamp and every v from 2 to K: "level at least v". Add the arrow from v + 1 to v. "At least 1" is always true and "at least K + 1" always false, so handle these as constants. For a sum ceiling x: not (a ≥ v) or not (b ≥ x − v + 1). For a sum floor x: (a ≥ v + 1) or (b ≥ x − v). For a difference: not (a ≥ v) or (b ≥ v − x). An "or" rule is one clause. Solve 2-SAT on about 40000 nodes and 400000 arrows, then each level is 1 plus the number of true thresholds.

## Writing The Solution

Read the input, call `lampLevels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lamp-levels-that-obey-every-ru-run]]

The time complexity is O((n + m) · K) and the extra space is O((n + m) · K).

Common mistake: leaving out the arrows between neighbouring thresholds. Then "at least 5" can be true while "at least 3" is false.

**A small integer in 2-SAT is a staircase of "at least v" booleans.**
