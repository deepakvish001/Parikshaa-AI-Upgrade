## Problem

**Move every film's scores so that their average is zero, then measure how each pair of films varies together.**

```text
Input     Output
2         8.000000 4.000000
3 2       -2.000000 -2.000000
6 2       0.000000 -1.000000
8 3       2.000000 3.000000
10 7      4.000000 5.000000
1 3       5.000000 7.000000
40 0 75   40.000000 0.000000 75.000000
          0.000000 0.000000 0.000000
          0.000000 0.000000 0.000000
          0.000000 0.000000 0.000000
          0.000000 0.000000 0.000000
```

Film 1 has average 8 and film 2 has average 4. The centred columns are -2, 0, 2 and -2, -1, 3, whose products add to 10; half of that is 5.

## Understand The Problem

- A row is a member and a column is a film, so averages run down the columns.
- The diagonal of the spread table holds each film's own variance.
- A negative entry means that one film goes up where the other goes down.

> **Note:** We divide by n - 1 because the average was taken from the same scores. That leaves only n - 1 free differences.

## Coming Up With The Solution

### Example 1: two members and two films

Scores 4, 10 and 8, 2. The averages are 6 and 6. The centred rows are -2, 4 and 2, -4. The products of the two films are -8 and -8, so the entry is -16 / 1 = -16. The variances are 8 and 32.

**Why this example?** Both films have the same average here, yet they vary very differently.

### Brute force

Loop over both films of a pair and over all members. With 2000 members and 12 films that is 288,000 products in Python, one by one.

### Optimal

`mean(axis=0)` gives one average for each film. Broadcasting subtracts it from every row and makes a new float array, so the whole-number input stays as it was. The product of the turned centred table with the centred table holds all pairs. Divide by `max(n - 1, 1)`: with one member the products are already zero, and the division stays safe.

## Writing The Solution

Read the input, call `around_average`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d^2) and the extra space is O(n d + d^2).

Common mistake: Writing `scores -= mean`. The array holds whole numbers, so NumPy refuses it, and it would also spoil the caller's data.

**First remove the average, then ask what moves together.**
