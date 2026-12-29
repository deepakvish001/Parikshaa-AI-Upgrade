Two very long totals are written as linked lists, **one digit per node**, with the **most significant digit first**. **For each pair, print their sum.** A total can have up to `10^5` digits, so no `long long` can hold it. For example, `987` and `45` give `1032`, and `999` and `1` give `1000`. The slips of each total are numbered from `1`.

For a total with `len` slips, `h` is the first slip, `d[i]` is the digit on slip `i`, and `next[i]` is the slip after `i`, or `0` if `i` is the last.

Write a function `addLists(val, nxt, headA, headB, freeSlot)` (in Python: `add_lists(val, nxt, head_a, head_b, free)`, in C: `add_lists(val, nxt, head_a, head_b, free_slot)`). Both totals live in the same arrays: `val[i]` is the digit on slip `i` and `nxt[i]` is the next slip, with `0` for "none". The slots from `freeSlot` on are unused, with room for every slip of the sum; make the sum there. Return the first slip of the sum. **Do not turn a total into an integer or a string to add it**: add digit by digit on the chains. You may also build real nodes instead.

> **Note:** You add from the units digit, but the chains start at the other end. Walking from the first slip again for every place is far too slow.
