Seth Girdharilal runs a wholesale grain shop in Chandni Chowk, and his munim tests every new clerk with a game from the old bahi-khata days. He writes two very long totals on paper slips, **one digit per slip**, and ties the slips of each total into a chain. The first slip of a chain holds the **most significant digit**, the next slip the next digit, and so on, down to the units digit on the last slip.

The slips of each total are numbered from `1`. For a total with `len` slips, `h` is the first slip, `d[i]` is the digit on slip `i`, and `next[i]` is the slip after slip `i`, or `0` if slip `i` is the last.

The clerk must write the **sum of the two totals** in the same way: a new chain of slips, most significant digit first. The totals can have up to `10^5` digits, so no calculator (and no `long long`) can hold them.

For example, the totals `987` and `45` give `1032`, and `999` and `1` give `1000`.

You get several pairs of totals. **For each pair, print the sum.**

Write a function `addLists(val, nxt, headA, headB, freeSlot)` (in Python: `add_lists(val, nxt, head_a, head_b, free)`, in C: `add_lists(val, nxt, head_a, head_b, free_slot)`). Both totals live in the same arrays: `val[i]` is the digit on slip `i` and `nxt[i]` is the next slip, with `0` for "none". The slots from `freeSlot` on are unused, with room for every slip the sum needs; make the slips of the sum there. Return the first slip of the sum. **Do not turn a total into an integer or a string to add it**: add digit by digit on the chains. You may also build real nodes with pointers or references instead of the arrays.

> **Note:** You add from the units digit, but the chains start at the other end. Walking from the first slip to the units digit again for every place is far too slow for `10^5` digits.
