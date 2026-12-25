## Problem

**Find the least and the most points team A can have, or say the table is impossible.**

```text
Input   Output
5       2 8
6 1 3
```

There are 10 matches and 20 points. The readable rows add to 10, so A and B have 10 together. The splits from 2 and 8 to 8 and 2 are possible.

## Understand The Problem

- `known` holds the points of the `n - 2` readable teams, in any order.
- Every match adds exactly 2 points to the table.
- A wrong copy can make the table impossible; then print `-1`.

> **Note:** The test below is both needed and enough, so you never have to build the match results.

## Coming Up With The Solution

### Example 1: four teams with two rows hidden

Take four teams and readable points 6 and 4. Six matches give 12 points, so A and B have 2. The split 0 and 2 gives the sorted list 0, 2, 4, 6: its running sums 0, 2, 6, 12 meet the needs 0, 2, 6, 12. The split 1 and 1 also passes. So A has from 0 to 2.

**Why this example?** Every running sum is exactly at its limit, which shows why the test is tight.

### Brute force

Try all three results of every match. With `10^5` teams there are about five billion matches, so even one table is too much.

### Optimal

Look at the k weakest teams. Their own matches already give them `k(k - 1)` points, so this is needed. It is also enough, together with the total `n(n - 1)`. So A and B have `T = n(n - 1) - sum`. Moving a point from the richer of them to the poorer never lowers a small running sum, so equal splits are the easiest. Check the middle split; if it fails, nothing works. Otherwise binary search the smallest good value. The largest is `T` minus it.

## Writing The Solution

Read the input, call `smudgedRange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-league-table-two-smudged-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: checking only that each hidden team has between 0 and `2(n - 1)` points.

**Test a tournament table at its weakest group.**
