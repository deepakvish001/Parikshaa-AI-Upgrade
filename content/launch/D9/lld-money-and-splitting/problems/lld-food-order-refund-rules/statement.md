**Write `Restaurant`, `DistanceFee`, `StageRefund` and `FoodApp`**: a food app from the cart to the refund, in whole rupees.

Given interfaces: `DeliveryFee` with `fee(food, km)`, and `RefundRule` with `refund(stage, food, fee)`. `food` is the price of the dishes.

- `DistanceFee(perKm, freeFrom)`: `km * perKm`, but `0` when `food` is at least `freeFrom`.
- `StageRefund(percent)`: in stage `placed` everything, `food + fee`. In `cooking` the `fee` and `percent` % of `food`, rounded down. In `onway` `0`.
- `Restaurant(name, km)`:
  - `setDish(dish, price)` adds a dish or changes its price.
  - `removeDish(dish)` returns `false` if it is not on the menu.

`FoodApp(fee, rule)`:

- `addRestaurant(restaurant)`, `addRider(name)`: `false` if the name is taken.
- `setFee(fee)`, `setRule(rule)`: for orders placed from now on. **A placed order keeps its bill and its refund rule.**
- `addToCart(customer, restaurant, dish, quantity)` gets the restaurant's name and returns a word: `no_dish` if there is no such restaurant or dish, else `other_restaurant` if the cart holds dishes of another one, else `ok`. The same dish again adds to the quantity.
- `cartTotal(customer)`: the dishes at today's prices; one that left the menu counts `0`.
- `clearCart(customer)` empties it.
- `place(customer)`: returns the order's number `1`, `2`, `3`, … and empties the cart. Returns `0` and changes nothing if the cart is empty or one of its dishes left the menu.
- `cook(id)`: `placed` to `cooking`. `deliver(id)`: `onway` to `delivered`. In any other stage: `false`.
- `pickUp(id)`: `cooking` to `onway`, with the free rider who has waited longest. Returns his name, or `-` if the stage is wrong or nobody is free. After `deliver` or `cancel` he goes to the end of the line.
- `cancel(id)`: from `placed`, `cooking` or `onway` to `cancelled`. Returns the refund of the order's rule, but never more than the bill; `-1` if it cannot be cancelled.
- `status(id)`: the stage, or `unknown`. `bill(id)`: `food + fee`, `0` if unknown.
- `earned()`: all bills less all refunds.

An unknown number is refused like a wrong stage. In Python: `set_dish`, `add_to_cart`, `pick_up` and so on.

In Python the methods are `remove_dish`, `add_restaurant`, `add_rider`, `set_fee`, `set_rule`, `cart_total` and `clear_cart`.
