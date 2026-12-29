Design a token board of size `k` where tokens can be added and removed at both ends.

A board shows a row of token numbers and has room for `k` of them. When it is **full**, adding at one end pushes out the token at the **other** end.

**Build the class `TokenBoard`.**

- `TokenBoard(k)` makes an empty board.
- `pushLeft(x)` and `pushRight(x)` add token `x` at that end. Each returns the token that was pushed out, or `-1` if none was.
- `popLeft()` and `popRight()` take the token at that end off the board and return it, or `-1` if the board is empty.
- `total()` returns the sum of all tokens on the board (`0` if empty).

In Python and C the names are `push_left`, `push_right`, `pop_left`, `pop_right` and `total`. The program reads the operations and prints what each call returns.
