## Problem

**Improve the habits round by round, using the exact worth of the present habits each time, until no place has a really better move.**

```text
Input      Output
1          2
2 2 0.50   1 0
100 0      6.000000 12.000000
0 100
0 100
100 0
2 0
6 1
0 0
```

Moving from place 0 to place 1 is worth 6 against 4 for staying. After that change nothing beats the habits, so round 2 is the last.

## Understand The Problem

- One round is one exact evaluation and one look at all the moves.
- The final round, which changes nothing, is counted.
- A habit that ties with the best move stays.

> **Note:** The new habits are never worse in any place. There are only finitely many sets of habits, so the rounds must end.

## Coming Up With The Solution

### Example 1: two corners

Staying at corner X earns 1, at corner Y earns 3, walking earns 0, gamma is 0.5, and both habits are to stay. The worths are 2 and 6. Walking from X scores 0 + 0.5 * 6 = 3, more than 2: change. Walking from Y scores 1, less than 6: keep. Now X is worth 3. Staying at X scores 1 + 0.5 * 3 = 2.5, so nothing changes in round 2.

**Why this example?** One place changes and the other does not, and the second round shows why we need one more look.

### Brute force

Plain loops do elimination and score every move. With 120 places one elimination is about two million steps in Python, and a row of places can need over a hundred rounds.

### Optimal

With fixed habits V obeys linear equations. Index `P` and `R` with the habits to get the matrix and the right side, solve once, then `R + gamma * (P @ V)` holds the score of every move. Compare each row's maximum with the present habit's score and change only the rows with a gain above the margin.

## Writing The Solution

Read the input, call `improve_habits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds * (S^3 + S^2 A)) and the extra space is O(S^2 A).

Common mistake: Taking the first best move every time. Then a tie counts as a change, and rounding noise can swap two equal habits for ever.

**Price the habit you have exactly, then change it only for a real gain.**
