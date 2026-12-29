**Write the classes `FlatOff`, `PercentOff` and `Bill`**, so that a bill can take any kind of discount, even one that you have never seen.

The interface `Discount` is given. It has one method, `amountOff(total)`: how many rupees this discount takes off a bill of `total` rupees.

- `FlatOff(amount, least)`: takes off `amount` when `total` is at least `least`, otherwise `0`.
- `PercentOff(percent, cap)`: takes off `percent` % of `total`, rounded down, but never more than `cap`.
- `Bill()` starts empty and has four methods:
  - `addItem(price, quantity)` adds goods to the bill.
  - `addDiscount(discount)` attaches a discount. A bill may have many, also two of the same kind.
  - `total()` returns the price of all the goods, without discounts.
  - `payable()` returns what is left to pay. **Every discount is worked out on `total()`**, not on what another discount left. The answer is never below `0`.

Goods and discounts may come in any order: a discount counts the goods that are on the bill when `payable()` is called.

The program around your classes has a third discount of its own, `RoundDown`. It gives it to your `Bill` like any other. So `Bill` must not ask which class a discount is.

In Python the methods are `amount_off`, `add_item` and `add_discount`.
