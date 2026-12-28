## Problem

**Add the right seat row to every real token, and send every token's gradient back to the row it used.**

```text
Input     Output
1         5.000000 5.000000
2 3 2 4   1.100000 1.000000
0 1 1     2.200000 2.000000
1 1 1     3.100000 1.000000
5 5       4.200000 2.000000
1 0       5.300000 3.000000
2 0       4.000000 40.000000
3 0       6.000000 60.000000
4 0       5.000000 50.000000
5 0       0.000000 0.000000
0.1 1
0.2 2
0.3 3
0.4 4
9 9
1 10
2 20
3 30
4 40
5 50
```

The two texts have 2 and 3 real tokens. Seats 0 and 1 are used twice, seat 2 once and seat 3 never, so `D` ends with a sum of two, a sum of two, one vector and zeros.

## Understand The Problem

- The seat counts real tokens, not places in the stored row.
- `D` has the shape of `P`, whatever the size of the batch.
- Padding takes part in neither step.

> **Note:** Row 0 is used by every text and a late row only by long ones. That is why late rows of a learned table are often badly trained.

## Coming Up With The Solution

### Example 1: two short texts

The masks are 0 1 1 and 0 0 1, with gradients 4 on padding, 1 and 2 in the first text, 5 in the second. The seats are 0 and 1, then 0. Row 0 gets 1 + 5 = 6 and row 1 gets 2.

**Why this example?** Both texts end at the same place but start at different ones, and still share row 0.

### Brute force

Three loops over texts, places and numbers with a counter for the seat. It is correct and easy to check, but slow for a real batch.

### Optimal

`cumsum` of the mask along a row, minus 1, is the seat of each real token. Take only the real places with the mask. Add `P[seats]` there, and collect the gradients with `np.add.at(D, seats, G[mask])`.

## Writing The Solution

Read the input, call `add_seats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((B·T + L)·d) and the extra space is O((B·T + L)·d).

Common mistake: Writing `D[seats] += G[mask]`. NumPy reads the old rows once, adds, and writes back, so of all tokens on a seat only the last one counts.

**A row used many times is owed every one of its gradients.**
