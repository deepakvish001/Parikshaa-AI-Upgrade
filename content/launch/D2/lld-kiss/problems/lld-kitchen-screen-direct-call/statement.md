**Rewrite the class `Kitchen` so that it uses the answer of the screen.** The starter holds the working code. The kitchen puts every message on its own event bus, with topics, a queue and listeners. There is one listener, the screen, and there will never be another. The bus throws away what the screen answers.

The interface `Screen` is given: `show(text)` shows one message and returns true when a waiter has seen it.

- `Kitchen(screen)`: this kitchen sends its messages to this screen.
- `order(dish)`: a new order. Orders get the numbers 1, 2, 3 and so on. Shows `new N dish` and returns the number `N`.
- `ready(number)`: the dish is cooked. Shows `ready N dish`. **New:** when the screen answers true, the order is closed and the word is `served`. When it answers false, the order stays open and the word is `waiting`; `ready` may be called again and shows the message again.
- `cancel(number)`: shows `cancel N dish`, closes the order whatever the screen answers, and returns `cancelled`.
- `openOrders()`: the numbers of the open orders, smallest first.

`ready` and `cancel` return `none` and show nothing when there is no open order with this number.

When `ready` or `cancel` closes the last open order, one more message follows its own: `all clear`. The answer to `all clear` and to `new` is not used.

Each message must be on the screen before the method returns, in the order given here. The program has several kitchens, each with its own screen, and writes down every message at the moment of `show`.

In Python the last method is `open_orders`.
