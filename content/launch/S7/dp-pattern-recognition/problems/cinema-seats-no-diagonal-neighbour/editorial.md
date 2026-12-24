## Problem

**Choose seats with the largest total under the two rules.**

```text
Input   Output
2 2     12
5 6
7 -1
```

Taking both front seats blocks the back seat of value 7 diagonally. The left column gives 5 + 7 = 12, which is better.

## Understand The Problem

- A broken seat can never be chosen.
- The line rule works inside one row.
- The diagonal rule works between two neighbouring rows only.

> **Note:** Because rows further apart never interact, the previous row is all you need to remember.

## Coming Up With The Solution

### Example 1: a zigzag hall

Rows 1 9 1 and 9 1 9. Choosing the middle 9 above blocks both 9s below. Choosing both 9s below blocks the middle above but allows the two 1s above, for 9 + 9 + 1 + 1 = 20.

**Why this example?** It shows that the best choice in one row depends on the next row.

### Brute force

Try every set of seats in the hall. With 1600 seats that is impossible.

### Optimal

A row choice is a mask of up to 8 bits. Masks with three bits in a line are dropped, leaving 149. For each row, a mask is allowed if it uses no broken seat. Its best total is its own value plus the best total of a previous mask that has no bit one step to the left or right of its bits. Precompute which pairs fit. The answer is the best value after the last row.

## Writing The Solution

Read the input, call `bestSeats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cinema-seats-no-diagonal-neigh-run]]

The time complexity is O(r · M^2), M = 149 row choices and the extra space is O(M).

Common mistake: testing only one shift. The seat behind can be diagonal to the left or to the right.

**When one side of a grid is tiny, make a whole row the state.**
