A mobile shop wants to print combo offers. It has `n` back covers and `m` screen guards. Each item is made for one phone **model** and has a price.

A **combo** is one cover and one guard of the **same model**. The shop wants only the combos whose total price is at least `lo` and at most `hi`.

**Count these combos.** Two items with the same model and price are still different items, so they make different combos.

Write the function `countCombos(lo, hi, coverModel, coverPrice, guardModel, guardPrice)` (in Python and C: `count_combos`) that returns the count.
