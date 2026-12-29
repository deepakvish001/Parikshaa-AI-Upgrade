Write `static List<String> enter(String[] lines, long[] paid)`, which enters `n` mess fee slips. A slip is one line of items `room:amount` separated by commas. `paid` has one slot per room `1..R` (slot 0 unused).

A slip is **good** only if every item in it is good. For a good slip add each amount to its room. For a bad slip add **nothing**, and put `line i: reason` in the returned list (`i` counts slips from 1).

The reason comes from the first bad item, checked in this order:
1. `format`: the item does not have exactly one `:` (an empty item too).
2. `room`: the room is not a whole number from 1 to `R`.
3. `amount`: the amount is not a whole number from 1 to 5000.

A whole number is what `Integer.parseInt` accepts. A bad slip never stops the later ones.
