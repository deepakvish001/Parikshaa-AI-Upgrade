Remove from a linked list every node that has a strictly larger value somewhere after it. The list runs from the oldest notice to the newest: notice `i` has an importance `val[i]`, and `nxt[i]` is the notice just after it (`0` means none).

**A notice is removed if some notice anywhere after it has a strictly larger importance.** A later notice of equal importance does not remove it. All decisions are made by looking at the full row.

**Remove these notices from the list and return the first notice that stays.**

Write the function `dropOutdone(head, nxt, val)` (in Python and C: `drop_outdone`). Change only the links in `nxt`. Try to use `O(n)` time and no extra array, stack or recursion.
