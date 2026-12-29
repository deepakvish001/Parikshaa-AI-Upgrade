Decide for each order whether the agent may place it alone or the owner must look first, with a limit for **one mill on one day**.

The limit was ₹25,000 for one order. The agent bought sugar worth ₹96,000 from one mill on one day, in four orders of ₹24,000 each, and nobody was asked.

**Write `who_decides(usual, limits, orders)`.** All money is in whole paise.

- An order has a `day`, a `mill`, `lines`, each with `bags` and `rate` (the price of one bag), and `gst`, the tax in percent. Some orders have `freight`, the truck's charge.
- The mill's limit is `limits[mill]`, or `usual` for a mill that is not in `limits`. A limit of `0` means that the owner decides every order of this mill.

Take the orders as they come:

1. The cost of an order is the sum of `bags * rate`, plus the freight, plus the tax on both. The tax is rounded to whole paise, half a paisa up: `(2 * x * gst + 100) // 200` for the untaxed sum `x`.
2. Add to it the cost of all earlier orders that **the agent decided alone** for the same mill on the same day.
3. If the sum is not more than the limit, the answer is `"agent"`, otherwise `"owner"`.

**Return a list with `"agent"` or `"owner"` for each order.**
