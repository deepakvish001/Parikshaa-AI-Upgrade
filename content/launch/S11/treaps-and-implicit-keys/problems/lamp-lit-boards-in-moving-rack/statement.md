Wooden manuscript boards stand one behind another in a rack of a conservation room. The board at place `i` has height `a_i`. To inspect a stretch of the rack, a conservator puts a low lamp just before its first board. A board of the stretch **is lit** if it is **strictly taller** than every board of the stretch that stands before it. The first board of a stretch is always lit.

- `1 l r`: take out the boards at places `l` to `r` and put them back in the opposite order.
- `2 l r p`: lift the boards at places `l` to `r` as one block and put it back right after the first `p` of the remaining boards.
- `3 l r`: the lamp stands before place `l`. Report how many boards of places `l` to `r` are lit.

**Answer every event of kind `3`.** Write the function `litBoards(a, ops)` (in Python and C: `lit_boards`) that returns the answers in order.
