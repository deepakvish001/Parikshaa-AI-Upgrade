A station keeps buses, carts and trolleys. Each one gets only the add-ons it needs, in any order. The program has the class `Vehicle`, with `name`, `describe()` (returns the name) and `reset()` (does nothing).

**Write three mixins `Fuelled`, `Ticketed` and `Delayed`.** Each takes a base class and returns a new class that extends it.

- `Fuelled`: `fuel(x)` adds `x` litres, never above 100, and returns the litres now.
- `Ticketed`: `sell(k)` sells `k` seats if the total stays at most 40 and returns `true`; otherwise it sells none and returns `false`.
- `Delayed`: `late(m)` adds `m` minutes and returns the total.

Each mixin adds ` fuel=L`, ` sold=S` or ` late=M` **after** the base's `describe()` text, and its `reset()` sets its own number to 0 **and keeps the base's reset working**. Every number starts at 0 and belongs to one vehicle.
