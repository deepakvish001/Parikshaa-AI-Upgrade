At a wedding in Jaipur, the caterer Bhanwar Lal lays the sweet plates out on one long counter, in a single row. There are `n` kinds of sweets, numbered from 1 to `n`, and there are `c[k]` plates of kind `k`. The guests do not like to see the same sweet twice in a row, so **no two neighbouring plates may hold the same kind**.

Bhanwar Lal fills the row from left to right with a fixed rule. For each spot he takes, among the kinds that still have plates **and are not the kind he has just put down**, the kind with the **most plates left**. If several kinds are tied, he takes the one with the **smaller number**.

It is known that whenever a good row exists at all, this rule never gets stuck. If no good row exists, the rule gets stuck before all plates are placed.

**Print the row that Bhanwar Lal's rule makes, as the kind numbers from left to right. If no good row exists, print `-1`.**

Write the function `arrangeRow(c)` (in Python: `arrange`; in C: `arrange_row`), which returns the row, or says that there is none.
