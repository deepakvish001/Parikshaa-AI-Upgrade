## Problem

**After each new coin, count the one-way corridors that lead to a strictly costlier coin.**

```text
Input     Output
4 5 4     2
5 2 8 4   2
1 2       2
2 3       1
3 4
4 1
1 3
1 9
3 1
2 9
4 10
```

At the start the hall values are 5, 2, 8, 4. After hall 1 gets 9, the corridors from 2 to 3 and from 4 to 1 are rising, and the answer is 2.

## Understand The Problem

- A corridor has a direction.
- Equal values do not rise.
- Repeated corridors count once each, and changes stay.

> **Note:** A change can only alter the corridors that touch the changed hall.

## Coming Up With The Solution

### Example 1: a star with a heavy centre

Let the centre hold 5, with corridors to halls holding 3, 6, 9. Two of them are rising. Raise the centre to 7: only the corridor to 9 rises. With counts of the values 3, 6, 9 at the centre, "how many are above 7" is one lookup by blocks, without looking at each corridor.

**Why this example?** A centre with thousands of corridors is the case that breaks plain walking.

### Brute force

Walk every corridor of the changed hall. If two halls hold 45000 corridors and get 30000 changes, this is over a billion steps.

### Optimal

A hall with more than 2√m corridor ends is heavy, and there are at most about √m of them. A heavy hall keeps two tables of value counts, one for the halls it leads to and one for the halls leading to it, with a sum per 100 values. Its change asks for the number above and below the old and new value. A light hall walks its corridors. Afterwards every heavy neighbour moves its count from the old value to the new one, all corridors to the same hall in one step. Each change costs about √m plus √V.

## Writing The Solution

Read the input, call `risingCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rising-corridors-between-halls-run]]

The time complexity is O(m + q · √m + (heavy halls) · V), V = 10^4 and the extra space is O(√m · V + m).

Common mistake: updating the tables only for changes of light halls, so two heavy halls keep old values of each other.

**Walk the few, remember for the many.**
