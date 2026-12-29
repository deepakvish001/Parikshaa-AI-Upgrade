**Write two functions.** A `board` holds a cutoff that changes; a checker must remember the number **at the moment it was made**.

**Write two functions.**
`auto makeAboveTest(const int& board)` returns a lambda that takes one `int` and returns `true` when it is **strictly greater** than the cutoff the board showed when the lambda was made.
`int countAbove(const vector<int>& marks, const Test& test)` returns how many marks pass `test`.

The program keeps the board and the checkers, numbered `1, 2, 3, ...` in the order they are made.
