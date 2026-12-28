A photo printer has `n` inks. In the symmetric table `S` the entry (i, j) tells how much inks `i` and `j` leak into each other. The **leak energy** is the sum of the squares of all entries off the diagonal, both halves counted. The printer should have a table with no leak.

It mixes only two inks at a time. A **turn** of the pair (p, q), with p < q, takes an angle $a$ and makes two new inks out of the old ones. With $c = \cos a$, $s = \sin a$ and

$$R = \begin{bmatrix} c & -s \\ s & c \end{bmatrix}$$

on the places p and q, and the identity table everywhere else, the table becomes $R^\top S R$. The angle is chosen so that in the new table

- the entry (p, q) is 0
- the diagonal entry at p is **not smaller** than the one at q

If both hold already, nothing is turned. If only the second fails, the turn is a quarter turn: the two inks change places. Several angles can do the job. They differ only in signs that neither the energy nor the diagonal shows.

A **sweep** goes through all pairs once in the order (0, 1), (0, 2), …, (0, n-1), (1, 2), …, (n-2, n-1). Each turn works on the table that the turn before it left.

**Write `clean_by_turns(S, sweeps)`.** `S` is an `(n, n)` float array. Do `sweeps` sweeps and return two arrays: the leak energy after every single turn, so `sweeps` · n(n-1)/2 numbers, and the diagonal of the last table in its order. Do not change `S`: the program checks this and prints `the inputs were changed` if you did.
