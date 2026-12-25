The notices on a hostel board hang in one row, from the oldest on the left to the newest on the right. In the program the row is a **linked list**: notice `i` has an importance `val[i]`, and `nxt[i]` is the notice just after it (`0` means none).

The warden wants to clear the board. **A notice is removed if some notice anywhere after it has a strictly larger importance.** A later notice of equal importance does not remove it. All decisions are made by looking at the full row.

**Remove these notices from the list and return the first notice that stays.**

Write the function `dropOutdone(head, nxt, val)` (in Python and C: `drop_outdone`). Change only the links in `nxt`. Try to use `O(n)` time and no extra array, stack or recursion.
