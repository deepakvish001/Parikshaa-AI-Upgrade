## Problem

**Count pairs of corridors that meet in a room and take at most T seconds together.**

```text
Input   Output
5 5 9   4
1 2 6
1 3 2
4 1 9
1 5 3
2 3 7
```

Room 1 has times 2, 3, 6 and 9, and three of its pairs stay within 9. Room 3 has times 2 and 7, one more round. Room 2 has 6 and 7, which is 13. Total 4.

## Understand The Problem

- A round is a pair of corridors with a common room.
- Exactly `T` seconds is still allowed.
- Two corridors can share only one room here, so no round is counted twice.

> **Note:** Because of the last point, you can count inside each room alone and add the results.

## Coming Up With The Solution

### Example 1: one room with four corridors

Times at a room are 1, 4, 5 and 8, and T is 9. The ends are 1 and 8: the sum 9 fits, so 1 pairs with all three others. Then 4 and 8 is 12, so 8 is dropped. 4 and 5 is 9 and fits: 1 more. This room gives 4.

**Why this example?** It shows both moves: one that counts many pairs at once and one that drops a long corridor.

### Brute force

Try all pairs of corridors. With 70000 corridors that is about 2.4 * 10^9 pairs.

### Optimal

Build for each room the list of its corridor times. All lists hold `2 * m` numbers together. Sort a list, then keep `low` and `high`. If the two fit, add `high - low` and move `low`. If not, move `high` down. The answer can reach about 2.4 * 10^9, so use 64 bits.

## Writing The Solution

Read the input, call `countRounds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-corridor-runs-before-the-b-run]]

The time complexity is O(n + m log m) and the extra space is O(n + m).

Common mistake: looping over all pairs inside a room, which is too slow when one room has most corridors.

**An adjacency list lets you solve one small problem at each node.**
