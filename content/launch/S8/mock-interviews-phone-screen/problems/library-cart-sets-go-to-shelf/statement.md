A library clerk piles returned books on a cart, one on top of another. Every book belongs to a series. Series `s` is complete with `need[s]` books.

As soon as the top `need[s]` books of the pile all belong to series `s`, the clerk lifts that whole set off and sends it to the shelf. The books below become the new top, and later books are placed on them.

**Find the books still on the cart after all `n` books have arrived, from bottom to top.**

Write the function `leftOnCart(n, m, need, book)` (in Python and C: `left_on_cart`) that returns the series numbers left on the cart.
