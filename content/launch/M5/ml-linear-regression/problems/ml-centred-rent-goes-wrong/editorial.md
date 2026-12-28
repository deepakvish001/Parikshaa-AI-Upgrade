## Problem

**Repair a fit on centred data so that the base rent and the rents of new rooms are right.**

```text
Input   Output
1       30.000000000 2.000000000
3 1 1   110.000000000
10 50
20 70
30 90
40
```

The weight 2 is right. The averages of the known rooms are 20 and 70, so the base is 70 - 2 · 20 = 30 and a room of 40 costs 30 + 80 = 110.

## Understand The Problem

- Centring moves the cloud of rooms, not its tilt, so the weights need no repair.
- The base is the rent at clue 0, far from the average room.
- One new room must get one rent, no matter who is asked about with it.

> **Note:** This mistake hides well. When the new rooms have the same averages as the known ones, the broken guesses are right.

## Coming Up With The Solution

### Example 1: two rooms and a guest

Known rooms 10 and 30 with rents 40 and 100: averages 20 and 70, weight 3. The base is 70 - 3 · 20 = 10. A new room of 25 costs 10 + 75 = 85. Measured from the known average it is the same: 70 + 3 · 5 = 85.

**Why this example?** Both right ways are shown and agree.

### Brute force

Do not centre. Take the base as one more unknown and solve the larger system. The answer is the same, so it checks the repair.

### Optimal

Open the bracket in rent = average rent + weights · (clues - known averages). The part without clues is the base. Then use the raw clues of the new rooms.

## Writing The Solution

Read the input, call `centred_fit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d^2 + d^3) and the extra space is O(n d).

Common mistake: Repairing the base and also centring the new rooms. The averages are then taken off twice.

**The averages are part of the model: learn them once, from the known rooms, and keep them.**
