A board shows one high jump mark. **Find how many times a mark is written on the board, and the mark at the end.**

`jumps` holds `n` jumps in the order they were made.

- The first jump is always written on the board.
- A later jump is written (and replaces the mark) **only if it is at least `d` centimetres higher than the mark now on the board**.
- A jump that is higher than the mark by less than `d` changes nothing.

Write the function `boardMarks(n, d, jumps)` (in Python and C: `board_marks`) that returns these two numbers.
