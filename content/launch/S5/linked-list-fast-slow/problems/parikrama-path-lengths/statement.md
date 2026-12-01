At the Shivpur temple mela, volunteers put up `n` signboards, numbered `1` to `n`. Board `i` has one arrow that points to board `nxt[i]`. If `nxt[i]` is `0`, board `i` says **Exit** and the trail ends there.

Some trails lead into the **parikrama**: a loop of boards round the temple, where the arrows bring you back to a board you have already passed, again and again.

A family enters at board `s` and always follows the arrows. The organisers want two numbers for each entry board:

- `mu`: how many different boards the family passes **before** reaching the first board of the loop;
- `lam`: how many boards the loop has.

**For each entry, print `mu` and `lam`, separated by a space. If the trail ends at an exit, there is no loop: print the number of boards on the trail (counting `s` and the exit board) and `0`.**

The boards are nodes kept in an array: `nxt[i]` is the `next` of node `i`, and `0` plays the role of `nullptr` / `null`. You may walk the array, or build real nodes with pointers (C++) or references (Java).

Write the function `tailAndLoop(nxt, s)` (in Python and C: `tail_and_loop`) that returns the pair `mu`, `lam`.

Some facts to keep in mind:

- `s` itself can be on the loop: then `mu` is `0`.
- A board can point to itself: that is a loop of `1` board.
- Many boards can point to the same board, and boards the family never reaches can point anywhere.
- Try to use only a few variables, not an array of size `n`. Two pointers at different speeds are enough.
