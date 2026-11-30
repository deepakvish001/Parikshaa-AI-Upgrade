Worked examples 1 to 3 are in the earlier sections. The 4th puts both tools together and stores a big grid well.

A city has wards in a grid of `n` rows and `m` columns. There are `k` rounds of water tankers. Each round gives `x` litres to every ward in a rectangle. After all rounds come `q` questions: how many litres went to the wards in a rectangle?

1. Mark each round in a 2D difference grid: 4 corners, O(1).
2. Pass 1: a 2D prefix of the difference gives the litres in each ward.
3. Pass 2: a 2D prefix of the litres gives the table for rectangle sums.
4. Answer each question with the 4-term formula, O(1).

Both passes run **in the same array**, because each cell reads only cells above and to the left, which are done.

The grid is **1 flat array** of `(n+2) · (m+2)` cells: cell `(i, j)` lives at index `i · (m+2) + j`. 1 block of memory is faster to walk.

The input has 4 rows, 6 columns, 3 rounds and 3 questions:

| round | rows | columns | litres |
|---|---|---|---|
| 1 | 1 to 2 | 1 to 6 | 1000000000 |
| 2 | 2 to 4 | 3 to 4 | 700000000 |
| 3 | 3 to 4 | 1 to 6 | 5 |

The whole city gets 12 · 1000000000 + 6 · 700000000 + 12 · 5 = 16200000060 litres, far above 2^31 - 1. So every cell is `long long` in C++ and `long` in Java. Rows 2 to 3 and columns 3 to 4 get 4800000010. Wards `(4, 1)` and `(4, 2)` got only round 3, so their answer is 10.
