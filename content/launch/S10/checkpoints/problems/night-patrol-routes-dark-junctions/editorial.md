## Problem

**Count the walks of T minutes from junction 1 that are never at a dark junction at its dark minute.**

```text
Input     Output
3 5 3 4   2
1 2
2 1
2 3
3 1
1 1
1 1
2 2
3 1
```

In sample 1 only the walk 1, 2, 1, 2 survives three minutes, and junction 2 has two roads out, so there are 2 routes.

## Understand The Problem

- Junctions are dark only for the given minutes, so most of the night is ordinary.
- A dark moment at minute t removes the walks that are there after t roads.
- T is far too large to go minute by minute.

> **Note:** A row of n counts moves one minute by one multiplication with the road matrix, and the order of matrix powers can be applied to the row one at a time.

## Coming Up With The Solution

### Example 1: one junction dark in the middle of a long stay

Two junctions, all four roads, T = 3, and junction 2 dark at minute 2. After minute 1 the counts are (1, 1). After minute 2 they are (2, 2), and junction 2 is cleared: (2, 0). After minute 3 they are (2, 2), so there are 4 routes instead of 8.

**Why this example?** It shows that clearing is done on the row at that minute only, and the junction is used again after.

### Brute force

Move the counts minute by minute. It costs T times m, impossible for T = 10^18.

### Optimal

Sort the dark moments by time. Compute M, M², M⁴, ..., M^(2^59) once, about 60·n³ work. Keep the row of counts. To move from the last dark minute to the next one, take the gap and multiply the row by the powers of its set bits; a row times a matrix is only n². Then set the dark junction to 0. Several pairs with one time simply have a gap of 0. After the last pair, jump to T and add the row.

## Writing The Solution

Read the input, call `countRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-patrol-routes-dark-junct-run]]

The time complexity is O(n³ log T + k · n² log T) and the extra space is O(n² log T).

Common mistake: raising the matrix from the start for every gap, which is n³ per bit and about n times too slow.

**Prepare the powers once and push only a row through them.**
