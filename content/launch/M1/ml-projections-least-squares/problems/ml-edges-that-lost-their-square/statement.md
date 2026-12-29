Repair `square_corners(A)` so that its columns stay orthogonal even when the columns of `A` point almost the same way.

The program builds $Q$ column by column, left to right:

- take from column $a_j$ of $A$ its shadows on all earlier columns of $Q$; what is left is $r$;
- $q_j = r / \|r\|$.

On paper all columns of $Q$ are at right angles. But when the columns of $A$ are nearly parallel, the program returns columns meeting at **60 degrees** instead of 90. This happens with no error, although the formula is right.

**Find why, and repair `square_corners(A)`.** `A` is a float array of shape `(m, n)` with `m ≥ n`. Return $Q$ of the same shape. Do not change `A`.

A checker accepts $Q$ when:

- every column has length 1 and any two columns have dot product 0, both up to $10^{-12}$;
- column $a_j$ can be made from the first $j$ columns of $Q$ (counted from 1); what is missing is at most $10^{-11} \cdot \|a_j\|$;
- $q_j \cdot a_j > 0$, so no column is turned round.

In every test each column keeps at least $10^{-8}$ of its length after its shadows are removed, so none is dropped. Ready functions such as `np.linalg.qr` are allowed if all three rules hold.
