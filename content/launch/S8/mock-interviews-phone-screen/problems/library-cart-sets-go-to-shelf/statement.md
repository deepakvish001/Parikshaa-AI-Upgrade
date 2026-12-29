**Find the books still on a cart after all `n` books have arrived, from bottom to top.**

Books are piled one on top of another. Every book belongs to a series, and series `s` is complete with `need[s]` books.

As soon as the top `need[s]` books of the pile all belong to series `s`, that whole set is removed. The books below become the new top, and later books are placed on them.

Write the function `leftOnCart(n, m, need, book)` (in Python and C: `left_on_cart`) that returns the series numbers left on the cart.
