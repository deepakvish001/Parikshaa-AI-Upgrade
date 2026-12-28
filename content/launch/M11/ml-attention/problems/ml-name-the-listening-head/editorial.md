## Problem

**For each head take the mean weight on the previous word, on itself and on the first word, take the mean entropy, and name the head by the first rule that holds.**

```text
Input             Output
1                 previous 0.360964
2 4               spread 2.000000
1000 0 0 0
500 500 0 0
0 800 200 0
0 0 1000 0
250 250 250 250
250 250 250 250
250 250 250 250
250 250 250 250
```

Head 0 passes the first line with 0.9. Head 1 gives only 0.25 to each habit, so the list goes on to line 4, where 2 bits are enough.

## Understand The Problem

- A row is a listener and adds up to 1; a column does not.
- `previous` lies one step below the main diagonal, `itself` on it, `first` in column 0.
- The order of the list matters: a habit beats the spread.

> **Note:** Entropy in bits can be read as a number of words: 2 bits is like hearing 4 words equally.

## Coming Up With The Solution

### Example 1: one listener, number 3 of four words

Row 0.1, 0.1, 0.6, 0.2 for listener 3. The previous word gets 0.6, itself 0.2, the first word 0.1. The entropy is 0.3322 + 0.3322 + 0.4422 + 0.4644 = 1.5710 bits. The limit for spread is 1, yet the name is previous, since 0.6 comes first in the list.

**Why this example?** Both a habit and the spread hold here, so it shows why the order counts.

### Brute force

Walk through each row weight by weight. This is the same amount of work, but in slow Python steps, and it is easy to slip by one row.

### Optimal

Let i run over 2 to n - 1. Reading the maps at places (i, i - 1) and (i, i) gives both diagonals for all heads at once, and column 0 from row 2 on gives the third habit. Take means over the listeners. For the entropy put 1 in place of 0 inside the log. Then go through the list in order.

## Writing The Solution

Read the input, call `name_heads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h n^2) and the extra space is O(h n^2).

Common mistake: Using whole diagonals. For listener 1 the previous word and the first word are the same, and a short map is then named by its first two rows.

**A habit is a line in the map: a diagonal or a column.**
