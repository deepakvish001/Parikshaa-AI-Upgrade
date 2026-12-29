`n` paper slips hang on a wire, in the order the laundry bags came in: slip `i` is followed by slip `i + 1`. Each shows a room number. **For each wire, print the slip numbers sorted by room number, smallest first.** Slips with the same room keep their original order.

For example, if slips `1` to `4` show `305 112 305 112`, the sorted order is `2 4 1 3`.

Write a function `sortList(val, nxt, head)` (in Python and C: `sort_list`) that sorts the chain by **merge sort on the list**: split it, sort the parts, and merge them **by changing the links**. Return the first slip of the sorted chain. `val[i]` is the room number on slip `i` and `nxt[i]` is the next slip, with `0` for "none". Do not copy the slips into an array and do not use a library sort. You may build real nodes instead of the arrays.

> **Note:** A wire can have `10^5` slips. Putting each slip into place by walking the sorted part from the start is too slow.
