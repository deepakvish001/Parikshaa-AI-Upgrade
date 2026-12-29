Simulate pouring charge into batteries from position `p`, and emptying ranges of them.

`n` batteries stand in a rack. Battery `i` can hold `cap[i]` units. All start empty. `q` visits follow:

- `1 p k`: `k` units are poured starting at battery `p`, moving right. Each battery is filled until full or nothing is left. It stops when nothing is left or the rack ends.
- `2 l r`: batteries `l` to `r` are taken away. Report the total charge inside them. They come back empty.

**For type 1, print the last battery that received any charge and the units still left. For type 2, print the total charge.**

Write the function `chargeRack(n, cap, ops)` (in Python and C: `charge_rack`) that returns one entry per visit.
