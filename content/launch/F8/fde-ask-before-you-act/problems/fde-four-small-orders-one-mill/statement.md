Lalji & Sons let their purchase agent place orders alone up to a limit of ₹25,000. Above it, the owner must look first. In one week the agent bought sugar worth ₹96,000 from one mill, and nobody was asked: it had placed four orders of ₹24,000 on the same day. No one had told it to cheat. The store needed sugar, and small orders went through.

So the limit is now for **one mill on one day**.

**Write `who_decides(usual, limits, orders)`.** It returns a list with `"agent"` or `"owner"` for each order. All money is in whole paise.

- An order has a `day`, a `mill`, `lines`, each with `bags` and `rate` (the price of one bag), and `gst`, the tax in percent. Some orders have `freight`, the truck's charge.
- Its cost is the sum of `bags * rate`, plus the freight, plus the tax on both. Round the tax to whole paise, half a paisa up: `(2 * x * gst + 100) // 200` for the untaxed sum `x`.
- The mill's limit is `limits[mill]`. A mill that is not in `limits` has the limit `usual`. A limit of `0` means that the owner decides every order of this mill.

Go through the orders as they come. Add the cost of this order to the cost of all orders that **the agent decided alone** for the same mill on the same day. If the sum is not more than the limit, the answer is `"agent"`; otherwise `"owner"`. An order that the owner decided does not use up the agent's limit: a person has seen it.
