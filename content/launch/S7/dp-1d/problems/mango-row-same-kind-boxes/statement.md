Count the ways to cut a row of mangoes into boxes, modulo `1000000007`.

- The row is a string `s`. Each letter is a kind: `K` (Kesar), `D` (Dasheri) or `L` (Langra).
- Boxes are cut **without changing the order**. Each holds **exactly 2 or exactly 3** neighbouring mangoes.
- All mangoes in a box are of **the same kind**. None may be left out.
- Two ways are different if some box starts or ends at a different place.

**Return the number of ways modulo `1000000007`.**

Write the function `countPackings(s)` (in Python and C: `count_packings`) that returns this count.
