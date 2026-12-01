It is Annual Day at Sunrise Public School. On the stage there is one row of `n` chairs, numbered `0` to `n − 1` from the left, and there are `n` chief guests. Every guest gets exactly one chair. Principal Kulkarni wants to see **every** possible seating order before she decides.

The guests come in a list. The guest at position `0` of the list is guest `0`, the next one is guest `1`, and so on. No two guests have the same name.

**The order.** Fill chair `0` first, then chair `1`, and so on. For each chair, try the free guests in list order: guest `0` first if they are free, then guest `1`, and so on. Each time all the chairs are full, that is one seating order. So the first order is the list itself, and the last order is the list reversed.

For example, take the list anu, ravi, om. The 6 orders are:

1. anu ravi om
2. anu om ravi
3. ravi anu om
4. ravi om anu
5. om anu ravi
6. om ravi anu

This is **not** the alphabetical order of the names: `om` comes after `ravi` because it is later in the list.

**Print every seating order in this order, one per line, with the names separated by single spaces. Then print the number of orders.**

Write it as a recursive function `seatAll(names, used, cur, lines)` (in Python and C: `seat_all`; the starter shows the exact parameters in your language). `cur` holds the guests already seated on the first chairs, and `used[g]` is true for them. The function tries every free guest `g` on the next chair, in list order: it marks `g` as used, adds `g` to `cur`, calls itself, then takes `g` off and marks `g` free again. When every chair is full, it adds `cur` to `lines` as one line. It returns how many orders it listed.
