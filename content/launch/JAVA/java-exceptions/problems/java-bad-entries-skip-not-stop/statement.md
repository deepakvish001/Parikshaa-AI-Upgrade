The hostel mess gets `n` fee slips. A slip is one line with one or more items separated by commas. An item is `room:amount`.

**Write the method `static List<String> enter(String[] lines, long[] paid)`.** `paid` has one slot for each room `1..R` (slot 0 is unused). Go through all the slips in order.

A slip is **good** only if every item in it is good. For a good slip add each amount to its room. For a bad slip add **nothing**, and put `line i: reason` in the returned list, where `i` counts slips from 1.

The reason comes from the first bad item, checked in this order:

1. `format`: the item does not have exactly one `:` (an empty item is also this).
2. `room`: the room is not a whole number from 1 to `R`.
3. `amount`: the amount is not a whole number from 1 to 5000.

A whole number is what `Integer.parseInt` accepts. A bad slip never stops the later ones.
