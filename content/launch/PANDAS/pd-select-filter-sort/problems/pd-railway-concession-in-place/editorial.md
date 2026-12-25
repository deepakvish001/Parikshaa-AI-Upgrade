## Problem

**How do you update chosen rows of a table that the caller still holds?**

```text
Input      Output
1          450:CHECK 150:- 100:-
3 50 400
30 450
65 200
40 100
```

The fare of the second ticket drops from 200 to 150 because its passenger is 65, and only the first fare reaches 400, so only the first ticket is marked.

## Understand The Problem

- The function returns nothing; the table passed in is what gets printed.
- Both rules read the old fare.
- A fare stops at `0`.

> **Note:** an assignment on a filtered copy runs without stopping the program, yet changes nothing.

## Coming Up With The Solution

### Example 1: a discount that crosses the limit

Take `off = 30`, `limit = 90` and a ticket with age 72 and fare 100. The old fare 100 reaches 90, so the ticket is marked. The passenger is a senior, so the fare becomes 70. The result is `70:CHECK`.

**Why this example?** after the discount the fare is under the limit, so the order of the two checks matters.

### Brute force

Loop over the tickets, read the old fare, decide the mark, then lower the fare if the passenger is 60 or more. It is correct and linear, but slow in pandas when done row by row on a large table.

### Optimal

Make both boolean masks first, while the table is untouched. Then assign with `tickets.loc[mask, "fare"]` and `tickets.loc[mask, "mark"]`. One `loc` call names rows and column together, so pandas writes into the real table. In pandas 3 a form like `tickets[mask]["mark"] = ...` always writes into a temporary copy. Use `clip(lower=0)` so that the discount stops at zero.

## Writing The Solution

Read the input, call `revise_tickets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: chained indexing, or building the second mask after the fare has already changed.

**One `loc`, rows and column together, masks made before the first write.**
