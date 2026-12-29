**Write `BulkRule` and change `Shop`, so that the cart, the bill and the refund all use one discount rule** which can be changed.

Today "10 % off from 500 rupees on" is written three times inside `Shop`.

The interface `DiscountRule` is given. `amountOff(goods)` returns how many rupees come off when the goods cost `goods` rupees. The answer lies from `0` to `goods`. **The price** of some goods under a rule is their cost minus `amountOff` of that cost.

- `BulkRule(least, percent)`: takes off `percent` % of `goods`, rounded down, when `goods` is at least `least`, otherwise `0`.
- `Shop(rule)` starts with this rule, an empty cart and no bills.
  - `changeRule(rule)`: carts use the new rule from now on. **A bill keeps the rule it was made with.**
  - `add(item, cost, pieces)`: puts a line into the cart. The same item may be added again, also at another cost.
  - `cartTotal()`: the price of all goods in the cart under the shop's rule. An empty cart gives `0`.
  - `checkout()`: makes a bill from the cart, empties the cart and returns the bill's number: 1, 2, 3 and so on. An empty cart makes no bill and returns `0`.
  - `paid(number)`: the rupees the customer has paid for this bill and not got back. At first it is the price of its goods. An unknown number gives `0`.
  - `refund(number, item)`: takes every line of `item` off the bill and returns the money given back: `paid` minus the price of the goods left, **but never below `0`**. `paid` goes down by the money returned. An unknown bill, or an item not on it any more, gives `0` and changes nothing.

The program around your classes has a rule of its own, `FlatRule`, and uses it like yours.

In Python the methods are `amount_off`, `change_rule` and `cart_total`.
