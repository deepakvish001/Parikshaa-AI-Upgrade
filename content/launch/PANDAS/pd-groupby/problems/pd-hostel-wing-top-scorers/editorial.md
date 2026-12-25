## Problem

**How do you pick the best `k` residents of every wing, with ties decided by the roll number?**

```text
Input    Output
1        a 7 10
5 2      a 3 5
b 9 40   b 4 40
a 7 10   b 9 40
b 4 40
b 2 30
a 3 5
```

Wing a has two residents and two prizes, so both win, 10 points first. Wing b has 40, 40 and 30 points. The two with 40 are ordered by roll, 4 before 9, and they take both prizes.

## Understand The Problem

- The limit `k` is per wing, not for the whole sheet.
- The tie rule fixes exactly who wins, so the order of the sheet must not matter.

> **Note:** a wing can be smaller than `k`.

## Coming Up With The Solution

### Example 1: a tie at the last prize

Take `k = 2` and rows `(a, roll 8, 9)`, `(a, roll 6, 5)`, `(a, roll 5, 5)`. Sorted by points downwards and roll upwards they become rolls 8, 5, 6. The first two are 8 and 5. Roll 6 has the same points as roll 5 and still loses.

**Why this example?** the loser of the tie stands before the winner in the sheet, so keeping the sheet order would give the wrong person.

### Brute force

For each wing, gather its rows, sort them by `(-points, roll)` and cut after `k`. Scanning the whole sheet once per wing costs about `n * n` when every resident has a wing of their own.

### Optimal

Do the ordering once for the whole sheet: `sort_values(["wing", "points", "roll"], ascending=[True, False, True])`. Now the rows of a wing stand together and in order of merit. `groupby("wing").head(k)` keeps the first `k` rows of each wing without changing their order, and a smaller wing simply gives all it has. The result is already in the printing order.

## Writing The Solution

Read the input, call `wing_winners`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting only by points and letting ties fall as they were in the sheet, so a larger roll number can take the prize.

**Top k per group is one full sort followed by head of each group.**
