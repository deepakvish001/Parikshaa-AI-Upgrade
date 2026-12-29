**Take the shared global state out of `Menu`, `Kitchen` and `Cashier`**, so that several restaurants can run in one program.

In the starter all three classes read and write the static fields of `Shared`. That works for one restaurant. With a second one the prices, the waiting dishes and the money get mixed up. The constructors now receive what each object needs.

The interface `Till` is given. It has one method, `charge(table, rupees)`.

- `Menu()`:
  - `setPrice(dish, rupees)` adds a dish or changes its price.
  - `remove(dish)` takes it off the menu; `false` if it is not there.
  - `price(dish)` returns the price, `-1` if the dish is not on the menu.
- `Cashier()` is a `Till`:
  - `charge(table, rupees)` adds to what the table owes.
  - `due(table)` returns what the table owes, `0` for a table never charged.
  - `pay(table)` returns what the table owes, adds it to the cash and sets the table to `0`.
  - `cash()` returns all the money paid so far.
- `Kitchen(menu, till, size)`:
  - `order(table, dish)` returns `unknown` if the dish is not on the menu now, else `full` if `size` dishes are waiting, else puts it at the end of the queue and returns `ok`. **The price is the one at this moment**, whatever the menu says later.
  - `cookNext()` takes the first waiting dish, charges its price to its table once, and returns the text `table dish`, such as `4 poha`; `-` if nothing waits.
  - `cancel(table)` drops the waiting dishes of that table and returns how many. They are not charged. The others keep their order.
  - `waiting()` returns how many dishes wait.

Two kitchens may be given the same menu or the same till. The program also has a `Till` of its own. In Python the methods are `set_price` and `cook_next`.
