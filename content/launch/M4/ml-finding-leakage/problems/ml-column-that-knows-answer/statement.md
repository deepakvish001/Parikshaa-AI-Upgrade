An electricity office in Jamshedpur wants to know which homes will pay their next bill late. In the old table `late` is 1 for a home that paid late and 0 for the others. One column of the table was filled in only **after** the payment, for example the late fee. Such a column nearly gives the answer away, and it will be empty when the model is really used.

To find it, let every column guess **alone**, with one cut. For a cut $c$, which may be any number, also below or above all the values, there are two rules:

- say 1 for the homes with $x > c$ and 0 for the others;
- or the opposite: say 1 for the homes with $x \le c$ and 0 for the others.

The **score** of a column is the largest share of the `n` homes that such a rule gets right, over both rules and all cuts.

The **base** is the share you get right by saying the more common answer for everybody.

Let $W_j$ be the number of homes that the best rule of column $j$ gets wrong, and $B$ the number of homes that the base gets wrong. Column $j$ is **suspicious** when it leaves at most `p` percent of the base's mistakes:

$$B > 0 \quad \text{and} \quad 100 \cdot W_j \le p \cdot B$$

**Write `column_scores(table, late, p)`.** `table` is a 2-D integer array, one row for each home, and `late` a 1-D array of 0 and 1. Return `base`, a 1-D array with the score of every column, and the numbers of the suspicious columns in rising order (columns are numbered from 0). Do not change the inputs.

A column can have 50000 different values, so going through all homes again for every cut is too slow.

The program around your function reads the cases and prints the results.
