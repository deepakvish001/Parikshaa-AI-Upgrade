Gupta Mithai Bhandar gives every Diwali order a token number. The order slips hang on a spike near the counter, one below the other. Each slip only knows which slip hangs **right below** it. Slips are numbered `1` to `n` as labels; the spike can hold them in any label order.

`h` is the slip at the top. For every slip `i`, `next[i]` is the slip right below `i`, or `0` if `i` is the last. Going down the spike, the token numbers **never go down**: they stay the same or grow.

This evening the token printer jammed and printed some slips more than once. Rinku, who packs the boxes, wants exactly one slip per token. Of all the slips with the same token, he keeps the one nearest the top and pulls out the others, joining the thread around each one so the rest keep their order.

**For each spike, print how many slips were removed, and then the tokens of the slips that are left, from the top down.**

Write a function `removeDuplicates(tok, nxt, head)` (in Python and C: `remove_duplicates`) that unlinks the extra slips **by changing links only**, with `O(1)` extra memory, and returns how many slips it removed. You may build real nodes with pointers or references, or work on the arrays as the input gives them; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** The top slip always stays: it is the first slip of its token. Only the links below it change.
