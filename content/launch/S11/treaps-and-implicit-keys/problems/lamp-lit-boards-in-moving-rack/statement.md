Boards stand one behind another, and the board at place `i` has height `a_i`. A lamp stands just before the first board of a stretch. A board of the stretch **is lit** if it is **strictly taller** than every board of the stretch before it; the first board is always lit.

- `1 l r`: put the boards at places `l` to `r` back in the opposite order.
- `2 l r p`: lift the boards at places `l` to `r` as one block and put it right after the first `p` of the remaining boards.
- `3 l r`: the lamp stands before place `l`. Report how many boards of places `l` to `r` are lit.

**Answer every event of kind `3`.** Write the function `litBoards(a, ops)` (in Python and C: `lit_boards`) that returns the answers in order.
