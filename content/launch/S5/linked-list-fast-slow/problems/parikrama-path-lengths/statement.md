There are `n` signboards numbered `1` to `n`. Board `i` points to board `nxt[i]`, or `nxt[i]` is `0`, an **Exit**. A family enters at board `s` and always follows the arrows. Some trails run into a loop of boards.

- `mu`: how many different boards are passed **before** the first board of the loop;
- `lam`: how many boards the loop has.

**For each entry, print `mu` and `lam`. If the trail ends at an exit, print the number of boards on the trail (counting `s` and the exit board) and `0`.**

The boards are nodes in an array: `nxt[i]` is the `next` of node `i`, and `0` plays the role of `nullptr` / `null`. You may walk the array or build real nodes.

Write the function `tailAndLoop(nxt, s)` (in Python and C: `tail_and_loop`) that returns the pair `mu`, `lam`.

- If `s` is on the loop, `mu` is `0`.
- A board can point to itself: a loop of `1` board.
- Many boards can point to the same board, and boards never reached can point anywhere.
- Try to use only a few variables, not an array of size `n`. Two pointers at different speeds are enough.
