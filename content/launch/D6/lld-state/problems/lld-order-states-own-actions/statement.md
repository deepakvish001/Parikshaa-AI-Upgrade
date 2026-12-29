**Write the class `PlacedState`, the states that follow it, and the class `Order`**, so that each state knows its own actions and messages.

The interface `OrderState` is given:

- `name()`: the state's name.
- `actions()`: a list of the actions it allows, in alphabetical order.
- `perform(action, order)`: does one of its allowed actions and returns a message. To change the state it calls `order.moveTo(state)`.

`Order(amount, start)` begins in the state object `start`:

- `amount()` returns the price; `state()` returns the state object.
- `moveTo(state)` puts this very object in place, in any state.
- `actions()` returns the actions of the present state.
- `act(action)`: if the present state allows the action, it performs it and returns the message. Otherwise nothing changes and it returns `cannot ACTION while NAME`, like `cannot ship while placed`.
- `history()` returns the names of all states so far, oldest first: the start, then one for every `moveTo`.

These are the states, the actions they allow and their messages, where `A` is the amount:

- `placed`: `pay` leads to paid, `paid A`. `cancel` leads to cancelled, `cancelled, nothing to pay back`.
- `paid`: `ship` leads to shipped, `on the way`. `cancel` leads to cancelled, `cancelled, A paid back`.
- `shipped`: `deliver` leads to delivered, `delivered`. `miss` (nobody was home) stays in the same state object the first two times, `nobody home, try 1` and `nobody home, try 2`; the third time leads to cancelled, `sent back, A paid back`.
- `delivered`: `return` leads to returned, `returned, A paid back`.
- `cancelled` and `returned` allow nothing.

Of your states, the program itself makes only `PlacedState()`. It also has states of its own: an order may start in one, and `moveTo` may put one in at any time. The program empties every list it gets from `actions()` and `history()`; the order must not notice.

In Python the method is `move_to`.
