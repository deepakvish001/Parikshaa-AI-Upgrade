**Return the row of `n` shade numbers with the smallest total that matches the given neighbour XORs.** If several rows have the smallest total, return the one whose first shade is smallest.

Each shade is a non-negative integer. You get, for every pair of neighbours, `d[i] = shade[i] ^ shade[i+1]`, where `^` is bitwise XOR. Many rows of shades fit these numbers.

Write the function `restoreRow(n, d)` (in Python and C: `restore_row`) that returns the `n` shades from left to right.
