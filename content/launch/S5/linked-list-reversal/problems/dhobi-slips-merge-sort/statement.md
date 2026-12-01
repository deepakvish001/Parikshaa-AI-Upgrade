Ramu kaka is the dhobi of Kaveri Hostel. Every morning he collects the laundry bags and hangs one paper slip per bag on a long wire, in the order the bags came in. Each slip shows a room number. Slip `1` hangs first, then slip `2`, and so on up to slip `n`: the wire is a chain where slip `i` is followed by slip `i + 1`.

In the evening he delivers the bags floor by floor, so he wants the slips **sorted by room number, smallest first**. Two bags can come from the same room. Then the bag that came in **earlier must stay earlier**, because the boys of that room take turns.

For example, if the room numbers on slips `1` to `4` are `305 112 305 112`, the sorted order of the slips is `2 4 1 3`.

You get several wires. **For each wire, print the slip numbers in sorted order.**

Write a function `sortList(val, nxt, head)` (in Python and C: `sort_list`) that sorts the chain by **merge sort on the list**: split it, sort the parts, and merge them **by changing the links**. Return the first slip of the sorted chain. `val[i]` is the room number on slip `i` and `nxt[i]` is the next slip, with `0` for "none". Do not copy the slips into an array and do not use a library sort. You may build real nodes with pointers or references instead of the arrays.

> **Note:** A wire can have `10^5` slips. Putting each slip into its place by walking the sorted part from the start is too slow.
