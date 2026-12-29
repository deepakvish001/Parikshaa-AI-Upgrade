**Write the classes `Nearest`, `FewestDone` and `Dispatcher`**, which give every food order to one rider.

Two interfaces are given. `RiderRule` has `cost(steps, done)`: `steps` is the way from the rider to the restaurant, `|x1 - x2| + |y1 - y2|`, and `done` is how many orders the rider has delivered. The rider with the lowest cost gets the order. `Log` has `assigned(order, rider)`; call it **once each time** a rider gets an order. The program has a log and a rule of its own, `Mixed`.

- `Nearest()`: the cost is `steps`. `FewestDone()`: the cost is `done`.
- `Dispatcher(rule, log)` starts without riders.
  - `addRider(rider, x, y)`: a rider starts work at this place. False when the name is there.
  - `order(id, fromX, fromY, toX, toY)`: a new order, from a restaurant to a home. A free rider gets it at once; without one it waits. Returns its status, or `no` when the id was used before.
  - `delivered(id)`: the rider is now at the home, has one more order done, and is free. False when the order is not with a rider.
  - `cancel(id)`: false when the order is neither waiting nor with a rider. A rider who had it is free and stands where he was when he got it; nothing is counted as done.
  - `rest(rider)`: he gets no new orders, but keeps the one he has. False when unknown or already resting.
  - `back(rider)`: he works again. False when unknown or not resting.
  - `setRule(rule)`: used for orders that come from now on.
  - `status(id)`: `waiting`, `on:rider` (such as `on:ravi`), `done`, `cancelled` or `unknown`.

A rider is **free** when he has no order and does not rest. If two free riders cost the same, the one added first gets the order. Whenever a rider becomes free (added, delivered, cancelled or back), he gets the oldest waiting order at once, whatever the rule says.

In Python the methods are `add_rider` and `set_rule`; the others keep their names.
