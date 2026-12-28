## Problem

**Join the pair of groups that raises the total spread the least, again and again, and write down every join.**

```text
Input   Output
1       0 1 2.000000 2
4 1     2 3 8.000000 2
0       4 5 64.000000 4
2
7
11
```

The stalls 0 and 2 sit closest, then 7 and 11, and the last join pays for the distance 8 between the two centres.

## Understand The Problem

- Group numbers never come back: each join makes a new one.
- `cost` is a rise in squared distance, not a distance.
- Costs closer than `0.000001` are a tie, decided by the group numbers.

> **Note:** The costs add up to the spread of all stalls around their common centre. In sample 1 that is 2 + 8 + 64 = 74, a quick test of your program.

## Coming Up With The Solution

### Example 1: three stalls on a street

Stalls at 0, 3 and 4. The pairs cost 4.5, 8 and 0.5, so 3 and 4 join first. Their centre is 3.5 and the size is 2. Joining the stall at 0 costs (1 · 2 / 3) · 12.25 = 8.1667. The sum 8.6667 is the spread of all three around 7/3.

**Why this example?** It is the smallest case where the sizes 1 and 2 differ and change the cost.

### Brute force

Build every union and measure its spread from the stalls. With 600 stalls that is billions of steps.

### Optimal

Moving from a group's own centre to the common centre adds the size times the squared shift. Adding this for both groups gives the short formula with sizes and centres. Keep a cost table of the living groups in order of number. Take the first entry within the tie limit, delete its two rows and columns, and append the row of the new group.

## Writing The Solution

Read the input, call `cheapest_merges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3) simple steps, all inside NumPy and the extra space is O(n^2).

Common mistake: Placing the new centre halfway between the old ones. The larger group must pull it closer.

**Sizes and centres remember everything a join needs.**
