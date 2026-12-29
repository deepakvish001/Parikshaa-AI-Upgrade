`n` guests are to sit on `n` chairs numbered `0` to `n − 1`. The guest at position `0` of the list is guest `0`, the next is guest `1`, and so on. No two have the same name. **Print every seating order, one per line with names separated by single spaces, then the number of orders.**

**Order:** fill chair `0` first, then chair `1`, and so on; for each chair try the free guests in list order. So the first order is the list itself and the last is the list reversed. For anu, ravi, om:

1. anu ravi om
2. anu om ravi
3. ravi anu om
4. ravi om anu
5. om anu ravi
6. om ravi anu

This is **not** alphabetical order.

Write it as a recursive function `seatAll(names, used, cur, lines)` (in Python and C: `seat_all`; the starter shows the exact parameters). `cur` holds the guests already seated, and `used[g]` is true for them. Try every free guest `g` on the next chair: mark `g`, add to `cur`, call itself, then undo both. When every chair is full, add `cur` to `lines` as one line. Return how many orders were listed.
