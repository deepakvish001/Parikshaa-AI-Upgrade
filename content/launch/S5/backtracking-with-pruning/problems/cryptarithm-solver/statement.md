For each sum written in letters, like `DAL+DAL=BALL`, count its solutions and print the smallest.

- Each letter is one digit from 0 to 9 and always the same, and **different letters are different digits**.
- A word of two or more letters may **not start with 0**; a one-letter word may be 0.
- With digits put in, the sum must be right.

To compare solutions, write the letters' digits in **alphabetical order of the letters**; the smaller string is the smaller solution. For `DAL+DAL=BALL` (letters A, B, D, L) the only solution 750 + 750 = 1500 gives `5170`.

Solve **column by column from the right**, with a carry. Write `solveColumn(col, k, colSum, carry)` (in Python and C: `solve_column`):

- `col` counts from the right (0 is the last column). `k` is the next addend letter of this column, `colSum` the sum of addend digits already handled here, `carry` from the right.
- An addend letter with a digit is just added. One without tries 0 to 9, **never a used digit, never a leading 0**.
- **Forced digit:** if the letter is the last one in the column without a digit, does not appear later in the column, and the result letter already has a digit, try only the one digit that makes the column right.
- When all addend letters have digits, the result letter must be `(colSum + carry) % 10`: match it, or give it that digit if free and not a leading 0. Go to column `col + 1` with carry `(colSum + carry) / 10`.
- After the last result column it is a solution only if the carry is 0.

If the result has fewer letters than the longest addend, or more than one letter more, there is no solution.

Write `solvePuzzle(puzzle)` (in Python and C: `solve_puzzle`) that prepares the columns, runs the search and gives the count and the smallest digit string.

**Print the count and the smallest solution.** If there is none, print 0 and nothing else for it.
