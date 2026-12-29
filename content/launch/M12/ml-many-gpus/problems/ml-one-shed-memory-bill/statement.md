Find the memory of one machine (**shed**) for many training plans, and the plan that trains most rows.

A plan `k g z`: the model is cut across `k` sheds, `g` such groups train on their own rows, and `z` says what a shed shares.

**Weights.** A word table of `V` rows, `d` columns. Each of `L` layers has four `d × d` tables, two `d × f` tables and two lines of `d` numbers; one more line after the last layer. Layer tables are cut into `k` equal parts (`k` divides `d` and `f`). The word table is cut by rows; a shed needs room for $\lceil V/k \rceil$. Lines are not cut. $P$ is the count of these numbers in one shed.

**Per number:** weight 2 bytes, gradient 2 bytes, and Adam's two averages and exact weight copy, 4 bytes each.

**Sharing.** `z = 0`: a shed holds all. `z = 1`: Adam's three things for only $\lceil P/g \rceil$ numbers. `z = 2`: gradients too. `z = 3`: weights too.

**Rows.** Per row of `T` words, each layer stores $2 \cdot T \cdot d$ numbers whole and $T \cdot (3d + f)$ cut into `k` parts, 2 bytes each.

**Write `shed_bills(L, d, f, V, T, cap, plans)`**, `plans` an integer array `(m, 3)`. Return an integer array `(m, 3)`, line `i` being: bytes before any row, bytes per row, and the **most rows** a shed of `cap` bytes holds (0 if none). And a number: the plan, counted from 1, never 0, training the most rows at once over **all** its groups; ties: fewer sheds `k · g`, then earlier plan; 0 if none holds a row.
