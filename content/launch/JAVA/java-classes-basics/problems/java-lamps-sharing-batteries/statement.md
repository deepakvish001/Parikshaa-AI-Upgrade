A film set has `m` batteries and `n` lamps. Every battery starts full. Every lamp is plugged into one battery, and **several lamps may use the same battery**.

**Write the classes `Battery` and `Lamp`.**

- `new Battery(int capacity)` starts with `capacity` units. `int left()` gives the units in it now.
- `boolean take(long amount)`: if at least `amount` units are left, remove them and return `true`; otherwise remove nothing and return `false`.
- `void charge(int units)` adds units, but never above the capacity.
- `new Lamp(Battery battery, int draw)`: the lamp uses `draw` units a minute.
- `boolean shoot(int minutes)` takes `draw × minutes` units from its battery, all or nothing.
- `void plugInto(Battery battery)` moves the lamp to another battery. `int left()` gives the units left in the lamp's battery.

The program around your classes is written.
