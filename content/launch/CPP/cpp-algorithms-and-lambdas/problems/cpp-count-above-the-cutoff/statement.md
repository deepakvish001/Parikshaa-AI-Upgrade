A school has the marks of `n` students and one cutoff written on a board. The teacher changes the board often. Sometimes she makes a **checker**, which must remember the number on the board **at the moment it was made**, however the board changes later.

**Write two functions.**
`auto makeAboveTest(const int& board)` returns a lambda that takes one `int` and returns `true` when it is **strictly greater** than the cutoff the board showed when the lambda was made.
`int countAbove(const vector<int>& marks, const Test& test)` returns how many marks pass `test`.

The program keeps the board and the checkers, numbered `1, 2, 3, ...` in the order they are made.
