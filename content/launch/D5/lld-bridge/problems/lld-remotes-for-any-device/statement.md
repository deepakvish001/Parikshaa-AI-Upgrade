**Write two remotes, `Remote` and `SmartRemote`, and two devices, `Tv` and `Fan`**, so that each remote works with each device.

The interface `Device` is given: `isOn()`, `power(on)`, `level()`, `setLevel(level)` and `topLevel()`. Both devices start switched off. Their level can be set also while they are off, and a level out of range becomes the nearest allowed one.

- `Tv()`: levels `0` to `40`, starts at `10`. The level stays when it is switched off.
- `Fan()`: levels `1` to `5`, starts at `1`. Each `power(false)` puts the level back to `1`.

`Remote(device)`:

- `press()` switches the device over and returns whether it is on now.
- `up()` and `down()` return the level that the device has afterwards. When the device is on, `up()` first sends `level + 1`, but nothing at `topLevel()`; `down()` first sends `level - 1`, but nothing at `0`. When it is off, they send nothing.

`SmartRemote(device)` extends `Remote`. It can also be muted; it starts without mute.

- `mute()`: when the device is off, nothing happens. Otherwise the first call keeps the present level in mind and sends `0`; the next call sends the kept level and ends the mute. Returns the device's level.
- `up()` and `down()`: when muted and the device is on, they first send the kept level and end the mute, then do their usual step.
- `press()` ends the mute without sending a level.
- `jump(level)`: ends the mute without sending the kept level, switches the device on if it is off, then sends the smaller of `level` and `topLevel()`. Returns the device's level.
- `connect(device)`: when muted, first sends the kept level to the old device, on or off, and ends the mute. From then on the remote works with the new device.

**Two remotes may hold the same device**, so ask the device how things stand. The program has its own device, `Heater`, that writes down every `power` and `setLevel`. Asking it is free.

In Python the methods are `is_on`, `set_level` and `top_level`.
