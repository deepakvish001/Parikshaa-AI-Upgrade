A film set has `n` cameras. Each camera **has** one battery and one memory card. A battery can be taken out and put into another camera, and it keeps its charge.

**Write the classes `Battery`, `Card` and `Camera`.**

- `Battery()` starts full, with `level` equal to `100`. `charge(x)` adds `x`, but `level` never goes above `100`.
- `Card(size)` starts empty. It keeps `size` and `used`, and has a property `free` equal to `size - used`.
- `Camera(size, drain)` builds **its own** `Battery` and `Card` and keeps them in the attributes `battery` and `card`.
- `camera.shoot(m)` needs `m * drain` units of battery and `m` free minutes on the card. It returns `"low battery"` if the battery is short, else `"card full"` if the card is short, else `"ok"`. Only an `"ok"` shot changes anything.
- `camera.charge(x)` charges the battery that is in the camera now. `camera.format()` empties the card.
- `camera.status()` returns the tuple `(battery level, free minutes)`.

The program around the classes is written for you. It also swaps the `battery` attributes of two cameras directly.
