A map office measures a village with arrows, one in each **column** of a table $A$. From them the program in the editor makes a table $Q$ of clean arrows, column by column from left to right:

- take from column $a_j$ of $A$ its shadows on all earlier columns of $Q$; what is left is $r$
- column $q_j$ of $Q$ is $r / \|r\|$, so it has length 1 and keeps the direction of $r$

On paper all columns of $Q$ then stand at right angles. For most villages this is what comes out. But along a straight canal all the arrows point almost the same way, and there the office found clean arrows that meet at **60 degrees** instead of 90. No line of the program raises an error, and the formula on paper is right.

**Find why, and repair `square_corners(A)`.** `A` is a float array of shape `(m, n)` with `m ≥ n`. Return $Q$, of the same shape. Do not change `A`.

A checker reads your $Q$ and accepts it when three things hold:

- every column has length 1 and any two columns have a dot product of 0, both up to $10^{-12}$
- column $a_j$ can be made from the first $j$ columns of $Q$ (counted from 1); what is missing is at most $10^{-11} \cdot \|a_j\|$
- $q_j \cdot a_j > 0$, so no arrow is turned round

In every test each column keeps at least $10^{-8}$ of its length after its shadows are taken away, so no column has to be dropped.

You may repair the program or write the function anew. A ready function such as `np.linalg.qr` is allowed too, if the table you return keeps all three rules.
