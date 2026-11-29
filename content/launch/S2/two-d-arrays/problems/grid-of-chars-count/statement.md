Meera's class is making a **word-search board** for the school fair. The board is a grid with `n` rows and `m` columns, and every cell holds one lowercase letter. Before the board is printed, the teacher wants to check that no letter fills too much of it.

Row `r` of the grid is a string of `m` letters. The cell `g[r][c]` is the letter in row `r` and column `c`.

**Which letter appears the most times in the whole grid, and how many times does it appear?**

Write two functions:

- `letterCounts(g)` gets the grid and returns 26 numbers: box `k` is how many times letter number `k` appears. Letter `a` is number 0, `b` is number 1, and so on up to `z`, which is number 25.
- `bestLetter(counts)` gets those 26 numbers and returns the letter number with the biggest count.

The program around them reads the input and prints the letter and its count.

If two or more letters share the biggest count, print the one that comes **first in the alphabet**.
