## Problem

**Turn the pairs of inks one after the other and report the leak energy after each turn and the last diagonal.**

```text
Input   Output
2       0.000000000
2 1     3.000000000 -1.000000000
1 2     0.000000000
2 1     5.000000000 1.000000000
2 1
1 0
0 5
```

32 is 50 minus 2 times 9. The next turn clears an entry of 2.828 and takes 16 away.

## Understand The Problem

- The energy counts each leak twice, once in each half.
- A clean pair in the wrong order is turned too: a quarter turn.
- An entry that was cleared may come back in a later turn, but the energy as a whole still falls.

> **Note:** Turns keep the eigenvalues. When the leak is gone, they stand on the diagonal.

## Coming Up With The Solution

### Example 1: a table of two inks

Rows (2, 2) and (2, 5). The angle has the tangent of twice itself 4 over -3, so it is about 63.4 degrees. The new diagonal is 6 and 1, the energy falls from 8 to 0.

**Why this example?** Here the smaller angle, -26.6 degrees, clears the entry as well but leaves 1 before 6.

### Brute force

Build the full turn table and multiply two full products for every turn. For 60 inks and ten sweeps that is billions of steps.

### Optimal

Along an angle the form of the pair is a constant plus a wave of the double angle. The arctangent with two arguments gives its top, for equal and for clean pairs as well. Then mix two rows and two columns. The other entries of these rows only turn, so the energy falls by exactly twice the square of the cleared entry.

## Writing The Solution

Read the input, call `clean_by_turns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(sweeps · n^4) and the extra space is O(n^2).

Common mistake: Writing the new row p before row q is made. Row q is then built from the wrong row.

**Each turn moves energy onto the diagonal, and what lands there never leaks again.**
