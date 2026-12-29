Find the smallest total price to get `n` library books down to **exactly `0`**. A price list has four numbers:

- `one`: give away one book.
- `add`: take in one more book from another shelf.
- `half`: a van takes away half of the books. Only when the count is even.
- `third`: a big van takes away two thirds, so one third stays. Only when the count divides by `3`.

Steps may be done in any order and any number of times.

**Write `make_teller(one, add, half, third)`.** It returns a function `teller(n)` that gives the smallest price for `n` books with that price list. The program around it makes **two tellers**, one for each of two branches, and asks them questions in mixed order.
