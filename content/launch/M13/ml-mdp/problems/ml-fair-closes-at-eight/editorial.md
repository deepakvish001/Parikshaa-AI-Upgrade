## Problem

**Find the best move for every spot and every turn when the fair ends after a known number of turns.**

```text
Input        Output
1            11.000000 14.000000
2 2 3 1.00   1 0
1 2 1        0 0
100 0        0 1
0 100
0 100
100 0
1 0
3 0
5 0
```

Near the end the trolley goes home for the 5 rupees; early on it leaves the gate for the better spot. The first totals are 11 and 14.

## Understand The Problem

- The best move at one spot can change from turn to turn, so the plan is a table and not a single row.
- `crowd[t]` belongs to turn `t`, counted from the start.
- The closing value comes one turn after the last move, so it is weighted by `gamma` as well.

> **Note:** With a fixed end nothing can grow for ever. That is why `gamma` may be 1 here.

## Coming Up With The Solution

### Example 1: two spots, two turns

The gate pays 1 and the lane 4 for staying, walking pays 0, closing in the lane costs 6, gamma is 1. Last turn: the gate stays for 1 + 0 = 1. The lane can stay for 4 - 6 = -2 or walk for 0, so it walks. First turn: the gate stays for 1 + 1 = 2, the lane stays for 4 + 0 = 4.

**Why this example?** The same spot, the lane, has two different best moves.

### Brute force

Follow every line of play from the start: with 6 moves and 3 outcomes a turn this is 18 to the power T, hopeless even for T = 10. Remembering the answer for each spot and turn saves it, but plain loops are still slow.

### Optimal

After the last turn the totals are the closing values. If the totals after turn t are known, `crowd[t] * R + gamma * (P @ V)` scores all moves of turn t at once. Its row maximum is the new `V`, its lowest best column is row t of the table. T products are enough.

## Writing The Solution

Read the input, call `plan_until_close`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T * S^2 A) and the extra space is O(S^2 A + T * S).

Common mistake: Sweeping until the numbers settle and using one plan for the whole day. With a closing time that plan stays out too long.

**When the end is fixed, start planning at the end.**
