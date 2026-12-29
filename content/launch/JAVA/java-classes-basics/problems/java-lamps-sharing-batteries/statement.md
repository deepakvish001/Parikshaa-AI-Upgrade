Write the classes `Battery` and `Lamp`, where **several lamps may use the same battery**. There are `m` batteries, all starting full, and `n` lamps.

- `new Battery(int capacity)` starts with `capacity` units. `int left()` gives the units now.
- `boolean take(long amount)`: if at least `amount` units are left, remove them and return `true`; else remove nothing and return `false`.
- `void charge(int units)`: add units, never above the capacity.
- `new Lamp(Battery battery, int draw)`: the lamp uses `draw` units a minute.
- `boolean shoot(int minutes)`: take `draw × minutes` units from its battery, all or nothing.
- `void plugInto(Battery battery)`: move the lamp to another battery. `int left()`: units left in the lamp's battery.

The rest is written.
