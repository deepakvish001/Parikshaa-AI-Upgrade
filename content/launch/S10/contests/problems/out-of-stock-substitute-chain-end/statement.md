For every product, find what a customer gets when they ask for it.

- `n` products are sold. Every product `i` has one fixed **substitute** `s_i`, which may be `i` itself. Some products are in stock.
- For a request for product `i`: if it is in stock, it is sent. If not, its substitute is checked, and so on.
- Sometimes this goes round for ever. The products checked again and again form a **loop**.

**For every product `i`, return the number of the product that is sent, or, if nothing is ever found, minus the number of products in the loop.**

Write the function `finalItem(n, s, stock)` (in Python and C: `final_item`) that returns these `n` numbers.
