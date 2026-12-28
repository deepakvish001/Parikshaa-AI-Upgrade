A power company in Surat keeps bill rows for many houses. Some houses have two rows, some have hundreds. Each row says whether that bill was paid late (`1`) or on time (`0`). The rows must be dealt into `k` piles so that each pile can be the test pile once. All rows of a house must stay in **one** pile. The piles should also have nearly the same number of rows, and the late rows should not all meet in one pile.

The office fixed this way of dealing, so that everybody gets the same piles:

1. Put the houses in a line. The house with **more rows** comes first. On equal rows, the house with **more late rows** comes first. If these are equal too, the **smaller house number** comes first.
2. Take the houses in this order. Each house goes, with all its rows, into the pile that has the **fewest rows** at that moment.
3. If several piles have the fewest rows, take the one of them with the **fewest late rows**. If these are equal too, take the smallest pile number.

Piles are numbered from 0 to `k - 1` and all are empty at the start.

**Write `deal_houses(house, late, k)`.** `house` and `late` are 1-D integer arrays of length `n`. Return three 1-D integer arrays: the pile of every row in the order of the rows, the number of rows of every pile, and the number of late rows of every pile. Do not change the inputs. One case can have 50,000 houses and 2,000 piles.

The program around your function reads the cases and prints the results.
