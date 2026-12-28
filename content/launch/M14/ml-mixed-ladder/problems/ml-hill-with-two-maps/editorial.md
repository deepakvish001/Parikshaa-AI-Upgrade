## Problem

**Find the scale, the turn and the shift that carry the first map onto the second with the least trusted squared error.**

```text
Input            Output
1                2.000000 0.000000
4                0.000000 -1.000000 0.000000
0 0 0 1 1 1 1    1.000000 0.000000 0.000000
2 0 0 1 5 1 1    0.000000 0.000000 1.000000
0 2 0 -3 1 1 3   1.000000 1.000000 1.000000
0 0 2 1 1 5 5
```

One unit of the first map is two of the second, its first direction points along the second one, and zero lands on (1, 1, 1).

## Understand The Problem

- `R` acts on columns, so with stones in rows you write `a @ R.T`.
- A mirror has determinant -1 and is refused, even with misfit 0.
- With all stones at one place the scale is 0 and only the shift matters.

> **Note:** The same step lines up two scans of a face, two protein shapes, or the word vectors of two languages.

## Coming Up With The Solution

### Example 1: two flat points about the middle

Take (1, 0), (-1, 0) on the first map and (0, 3), (0, -3) on the second, trust 1. Both middles are 0. The table is 6 from direction one to direction two and 0 elsewhere. The turn is 90 degrees, the spread of the first map is 2, so the scale is 6 / 2 = 3 and the misfit is 0.

**Why this example?** One entry of the table already tells direction and scale, which shows what the table collects.

### Brute force

Try many turns, with the best scale and shift for each. In three dimensions one-degree steps already mean millions of turns, and the answer is still rough.

### Optimal

The best shift sends middle to middle, so subtract the trusted middles. Then only $\sum w\, b^\top R\, a$ depends on the turn. Split its 3 by 3 table as $U S V^\top$; the sum is largest for $R = U D V^\top$, where $D$ is 1, 1 and the sign that makes the determinant +1. The scale is the signed sum of $S$ over the trusted spread of the first map.

## Writing The Solution

Read the input, call `match_maps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Fixing the sign in the turn but not in the scale. The lost direction works against the fit, so its stretch is subtracted.

**Centre, collect one small table, undo its turns, and pay for a mirror with the weakest direction.**
