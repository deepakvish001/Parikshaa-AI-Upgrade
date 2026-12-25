The mess menu is an object: each key is a dish name, each value is its price. From next month every price goes up by `rise` rupees, and a dish whose **new** price is more than `cap` is removed.

**Write `newMenu(menu, rise, cap)`.** It returns a **new** object with the dishes that stay, each with its new price, in the same order as in `menu`. A new price equal to `cap` stays. The old `menu` must not change.

The program around your function prints the new menu, and then the total of the old prices, which it reads from `menu` after your function has run.
