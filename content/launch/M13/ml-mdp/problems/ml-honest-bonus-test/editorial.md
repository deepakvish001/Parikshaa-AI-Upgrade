## Problem

**Decide whether marks on the rooms explain every bonus, and find those marks.**

```text
Input       Output
2           YES
3 3 1.00    0.000000 2.000000 5.000000
0 1 2.00    NO
1 2 3.00
2 0 -5.00
3 3 1.00
0 1 2.00
1 2 3.00
2 0 -4.00
```

Marks 0, 2 and 5 explain the first loop. The second loop pays 1 toffee a lap, and with gamma 1 marks always give 0 a lap.

## Understand The Problem

- Moves join rooms in both directions: knowing either end gives the other.
- With gamma 1 a whole group can be shifted by any number, so its lowest room is set to 0.
- With gamma below 1 a loop usually fixes the marks, so the lowest room need not be 0.

> **Note:** Potential-based bonuses are safe because along any path they cancel: only the first and the last mark are left, not the path.

## Coming Up With The Solution

### Example 1: a single loop with a discount

Take gamma 0.9, move 0 to 1 with bonus 8 and move 1 to 0 with bonus -10. Call the mark of room 0 x. The first move gives the mark (x + 8) / 0.9 for room 1. The second says 0.9 x - (x + 8) / 0.9 = -10. Times 0.9 this is 0.81 x - x - 8 = -9, so x = 1 / 0.19 = 5.263 and room 1 has 14.737.

**Why this example?** The loop with gamma below 1 leaves no freedom: x is not 0.

### Brute force

Write m equations in n unknowns and eliminate. With 40,000 moves and 80 rooms that is about 250 million steps in plain loops.

### Optimal

Start at the lowest room of a group with the unknown mark x, so a = 1 and b = 0. Along a move, the next mark is (mark + F) / gamma; against it, gamma times the mark minus F. Both keep the form a x + b. A leftover move gives factor times x = rest. Take the largest factor: if it is not 0 it fixes x, otherwise x = 0. One vectorised check of all moves decides.

## Writing The Solution

Read the input, call `find_marks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 + m) and the extra space is O(n + m).

Common mistake: Fixing x and stopping there. A second loop may ask for another x, and then the table is not honest.

**Carry the unknown along, let one loop fix it, and let all the moves judge it.**
