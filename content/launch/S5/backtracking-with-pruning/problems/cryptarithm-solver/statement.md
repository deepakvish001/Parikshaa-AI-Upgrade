At the Diwali mela in Chandni Chowk, Pinky didi runs a puzzle stall. She writes letter sums like `DAL+DAL=BALL` on a board, and anyone who solves one wins a box of jalebi. The rules of a letter sum:

- Each letter stands for one digit from 0 to 9. The same letter is always the same digit, and **different letters are different digits**.
- A word of two or more letters may **not start with 0**. A word of one letter may be 0.
- After every letter is replaced by its digit, the sum must be right.

Pinky didi wants to know how hard each puzzle is. **For each puzzle, count its solutions, and print the smallest one.**

To compare two solutions, write the digits of the letters in **alphabetical order of the letters**. The solution whose digit string is smaller is the smaller one. For `DAL+DAL=BALL` the letters are A, B, D, L, and the only solution 750 + 750 = 1500 gives the string `5170`.

Solve it **column by column from the right**, the way you add on paper, with a carry. Write the recursive function `solveColumn(col, k, colSum, carry)` (in Python and C: `solve_column`):

- `col` is the column, counted from the right (0 is the last column). `k` is the next addend letter of this column. `colSum` is the sum of the digits of the addend letters already handled in this column, and `carry` comes from the column to its right.
- An addend letter that already has a digit is just added. An addend letter without a digit tries the digits 0 to 9, but **never a used digit and never a leading 0**.
- **Forced digit:** if the letter is the last one of the column without a digit, it does not appear again later in the column, and the result letter of the column already has a digit, then only one digit can make the column right. Try only that digit.
- When every addend letter of the column has a digit, the result letter must be `(colSum + carry) % 10`. If it already has a digit, it must match; if not, it gets this digit when it is free and not a leading 0. Then go to column `col + 1` with the carry `(colSum + carry) / 10`.
- After the last column of the result, it is a solution only if the carry is 0.

Before the search, if the result has fewer letters than the longest addend, or more than one letter more, there is no solution.

Write `solvePuzzle(puzzle)` (in Python and C: `solve_puzzle`) that prepares the columns and runs the search. It gives the number of solutions and the smallest digit string.

If a puzzle has no solution, print 0 and nothing else for it.
