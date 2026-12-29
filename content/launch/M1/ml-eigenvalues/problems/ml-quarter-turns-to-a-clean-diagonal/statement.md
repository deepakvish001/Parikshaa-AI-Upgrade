Run `sweeps` sweeps of pairwise rotations on a symmetric table and report the off-diagonal energy after every turn.

`S` is a symmetric table for `n` inks: entry (i, j) tells how much inks `i` and `j` leak into each other. The **leak energy** is the sum of the squares of all entries off the diagonal, both halves counted.

A **turn** of the pair (p, q), p < q, takes an angle $a$. With $c = \cos a$, $s = \sin a$, put

$$R = \begin{bmatrix} c & -s \\ s & c \end{bmatrix}$$

on the places p and q, identity elsewhere; the table becomes $R^\top S R$. Choose the angle so that in the new table:

- entry (p, q) is 0;
- the diagonal entry at p is **not smaller** than the one at q.

If both hold already, nothing is turned. If only the second fails, it is a quarter turn: the two change places. Several angles may work; they differ only in signs that neither the energy nor the diagonal shows.

A **sweep** takes all pairs once in the order (0, 1), (0, 2), …, (0, n-1), (1, 2), …, (n-2, n-1). Each turn works on the table left by the one before.

**Write `clean_by_turns(S, sweeps)`.** `S` is an `(n, n)` float array.

**Return two arrays:** the leak energy after every single turn (`sweeps` · n(n-1)/2 numbers), and the diagonal of the last table in its order. Do not change `S`: the program then prints `the inputs were changed`.
