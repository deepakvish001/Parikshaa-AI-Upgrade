## Problem

**Repair an attention step so that no place takes anything from a padding word.**

```text
Input   Output
1       10.00000000
2 2 1   10.00000000
1 2     30.00000000
0 0     30.00000000
0 0
10
90
0 0
0 0
20
40
```

With one real word all the weight must fall on it, so both places give its value 10.

## Understand The Problem

- The rows of the score table look, the columns are looked at.
- Padding places get an answer too, a mix of the real words.
- Every row of weights adds up to 1.

> **Note:** Without padding the mask does nothing, so tests with equal lengths never show the fault.

## Coming Up With The Solution

### Example 1: three seats, one empty

Scores all 0, values 3, 9 and 300, two real words. Each place must give (3 + 9) / 2 = 6. The found program gives (3 + 9 + 300) / 3 = 104 everywhere: rows 1 and 2 still see the 300, and row 3, hidden as a whole, spreads evenly.

**Why this example?** Equal scores make the wrong share visible at once.

### Brute force

For every place take only the scores of the real words, make the softmax of that short list and mix. This is right by its very form, but slow in Python.

### Optimal

The found mask got its new axis at the end, so it lines up with the looking word and blanks rows. A row in which everything is hidden becomes an even spread, and the other rows are untouched. Put the new axis in the middle instead. The mask then lines up with the word that is seen, and stretches over all lookers. Set the hidden scores to minus infinity, subtract the row's maximum and take the softmax.

## Writing The Solution

Read the input, call `attend`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B · T^2 · D) and the extra space is O(B · T^2).

Common mistake: Setting weights to 0 after the softmax. The row then adds up to less than 1 and the answer shrinks.

**Say for each axis of a mask which axis of the scores it belongs to.**
