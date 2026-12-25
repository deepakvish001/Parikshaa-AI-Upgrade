Meena's shop has `n` items in a row in its billing app, numbered `1` to `n`. Item `i` earns a profit of `margin[i]` rupees at the normal price.

This week there are `q` offers. An offer `l r d` cuts `d` rupees from the price of **every** item from `l` to `r`. Offers **add up**: an item inside three offers loses all three cuts.

An item is sold **at a loss** if the total cut on it is strictly more than its margin. **Find how many items are sold at a loss, and the number of the first such item.** If there is none, the first item is `0`.

Write the function `lossItems(margin, offers)` (in Python and C: `loss_items`) that returns these two numbers.
