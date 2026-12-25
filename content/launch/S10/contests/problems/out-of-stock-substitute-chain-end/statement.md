A grocery app sells `n` products. Every product `i` has one fixed **substitute** `s_i`, which may be `i` itself. Some products are in stock now.

When a customer asks for product `i`, the app checks it. If it is in stock, the app sends it. If not, the app moves to its substitute and checks that one, and so on.

For some products the app goes round and round and never finds anything. The products that it then keeps checking again and again form a **loop**.

**For every product `i`, find what happens when a customer asks for it:** the number of the product that is sent, or, if nothing is ever found, **minus the number of products in the loop**.

Write the function `finalItem(n, s, stock)` (in Python and C: `final_item`) that returns these `n` numbers.
