## Problem

**Write the whole training loop so that it can stop after any plate and go on later from a small state.**

```text
Input                  Output
1                      2 1 2.250000
3 1 1 1 2 1 10 1 5 2   3.500000
0.5 4 0                3.500000
0                      4 2 2.250000
1 2                    3.500000
1 1                    3.500000
1 2
1 4
1 2
```

The first turn leaves the slope -4 of one row in the state. The second adds -2, and the step uses the mean -3, just as without the cut.

## Understand The Problem

- Slopes are gathered as sums; clipping comes once, after the division by the rows.
- The rate depends on the step count alone, so that count is enough.
- `done` is part of the state too.

> **Note:** Real jobs often save only right after a step. Then nothing is in the air, at the price of a few plates done twice.

## Coming Up With The Solution

### Example 1: a turn that ends inside a group

Plates of one row, slopes 6 and 2, then a cut, then 1 as the third of the group. The state holds the sum 8 and 2 rows. After the cut the sum is 9 over 3 rows, so the step uses 3.

**Why this example?** Without the saved sum the step would use 1 / 1 or 1 / 3, and both are far from 3.

### Brute force

Save the number of plates and train again from the start in every turn. With 5,000 turns of one plate that is 12.5 million plates instead of 5,000.

### Optimal

Handle one plate per turn of a `while`. Gather its slope. If the group is full or the epoch ends, divide, clip, find the rate, step and empty the sum. If the epoch ends, check the validation rows and the patience. Every variable that lives from one plate to the next goes into the state.

## Writing The Solution

Read the input, call `work`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((plates + k) * plate * d) and the extra space is O(d) for the state.

Common mistake: Keeping the bad epochs or the finished flag in a local variable. All looks well until a cut falls after a bad epoch.

**A loop can be cut anywhere when all that lives between two plates has a name in the state.**
