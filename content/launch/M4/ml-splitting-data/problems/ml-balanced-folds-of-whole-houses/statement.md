Deal bill rows into `k` piles so that all rows of a house stay in **one** pile and the piles have nearly the same size. `late` is `1` for a bill paid late and `0` for one paid on time.

1. Put the houses in a line. The house with **more rows** comes first. On equal rows, the one with **more late rows** comes first. If these are equal too, the **smaller house number** comes first.
2. Take the houses in this order. Each house goes, with all its rows, into the pile that has the **fewest rows** at that moment.
3. If several piles have the fewest rows, take the one with the **fewest late rows**. If these are equal too, take the smallest pile number.

Piles are numbered from 0 to `k - 1` and all are empty at the start.

**Write `deal_houses(house, late, k)`.** `house` and `late` are 1-D integer arrays of length `n`. **Return three 1-D integer arrays:** the pile of every row in the order of the rows, the number of rows of every pile, and the number of late rows of every pile. Do not change the inputs. One case can have 50,000 houses and 2,000 piles.
