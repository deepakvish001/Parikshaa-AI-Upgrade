Classes `Battery` aur `Lamp` likho, jahan **kai lamps ek hi battery use kar sakte hain**. `m` batteries hain, sab full shuru, aur `n` lamps.

- `new Battery(int capacity)` `capacity` units se shuru. `int left()` abhi ke units.
- `boolean take(long amount)`: kam se kam `amount` units bache hon to hatao aur `true` do; warna kuch mat hatao, `false`.
- `void charge(int units)`: units jodo, capacity se upar nahi.
- `new Lamp(Battery battery, int draw)`: lamp `draw` units minute leta hai.
- `boolean shoot(int minutes)`: apni battery se `draw × minutes` units lo, poore ya bilkul nahi.
- `void plugInto(Battery battery)`: lamp ko doosri battery par le jao. `int left()`: lamp ki battery mein bache units.

Baaki likha hua hai.
