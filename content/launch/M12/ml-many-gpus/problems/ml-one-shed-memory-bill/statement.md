Before renting sheds (machines) for a training run, you want the **memory bill of one shed** for many plans at once. A plan is `k g z`: the model is cut across `k` sheds, there are `g` such groups that each train on their own rows, and `z` says what a shed shares with the other groups.

**Weights.** The model has a word table of `V` rows and `d` columns. Each of its `L` layers has four `d × d` tables, two `d × f` tables and two lines of `d` numbers. After the last layer comes one more line of `d` numbers.

- Every table of a layer is cut into `k` equal parts, one for each shed (`k` divides `d` and `f`).
- The word table is cut by rows. A shed must have room for the largest part, $\lceil V/k \rceil$ rows.
- The lines of `d` numbers are not cut: every shed keeps all of them.

Call the count of all these numbers in one shed $P$.

**What each of the $P$ numbers needs.** The weight takes 2 bytes and its gradient takes 2 bytes. Adam keeps two running averages and one exact copy of the weight, 4 bytes each.

**Sharing `z`.** With `z = 0` a shed holds all of this. With `z = 1` it holds Adam's three things for only $\lceil P/g \rceil$ numbers. With `z = 2` the gradients are shared in the same way too, and with `z = 3` the weights as well.

**Rows.** For one row of `T` words, each layer stores $2 \cdot T \cdot d$ numbers whole and $T \cdot (3d + f)$ numbers cut into `k` equal parts, 2 bytes a number.

**Write `shed_bills(L, d, f, V, T, cap, plans)`.** `plans` is an integer array of shape `(m, 3)`. Return an integer array of shape `(m, 3)` and a number. Line `i` of the array holds for plan `i`: the bytes needed before any row comes in, the bytes for each row, and the **largest number of rows** a shed of `cap` bytes can hold (0 if not even one fits). The number is the plan, counted from 1, that trains on the most rows at once in **all** its groups together. A tie goes to the plan with fewer sheds `k · g`, then to the earlier plan. If no plan can hold a row, the number is 0.
