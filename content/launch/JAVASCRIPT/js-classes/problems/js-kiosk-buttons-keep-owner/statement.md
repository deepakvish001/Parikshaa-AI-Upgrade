A station kiosk wires its screen buttons straight to methods, like `const press = kiosk.sell`, and presses them later.

**Write the class `Kiosk`.** `new Kiosk(name, seats)` has three methods:

- `sell(k)`: if `k` seats are left, sells them and returns `sold k left L`; else returns `only L left`.
- `refund(k)`: if at least `k` seats are sold, takes them back and returns `back k left L`; else returns `only S sold`.
- `report()`: returns `name sold S left L`.

A method taken off a kiosk must **always work for that kiosk**, even if it is called alone or with `call` on another kiosk. The program also has `class Premium extends Kiosk`, which overrides `sell(k)` as `"VIP " + super.sell(k)`. Its sell button must give the `VIP` text too.
