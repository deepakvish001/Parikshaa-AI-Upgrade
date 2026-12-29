**Rewrite `Thermometer`, `Plug`, `DimLight` and `SwitchPanel`**, so that a device has only the roles it plays and the panel needs only one of them.

Today all devices are children of `Device`, which can do everything, and the panel only takes a `Device`. A new device that can only be switched does not fit.

Three small interfaces are given:

- `Readable`: `read()` returns a whole number.
- `Switchable`: `turnOn()`, `turnOff()`, `isOn()`.
- `Dimmable`: `setLevel(level)`, with `level` from 0 to 100.

The devices:

- `Thermometer(degrees)` can only be read: `read()` returns `degrees`.
- `Plug()` can only be switched. It starts off.
- `DimLight()` has all three roles. It starts off and remembers the level 100.
  - `setLevel(level)` from 1 to 100 remembers this level and turns the light on. `setLevel(0)` turns it off, and the remembered level stays.
  - `turnOn()` brings back the remembered level. `read()` returns the level when the light is on, `0` when it is off.

`SwitchPanel()` works with anything that is `Switchable`:

- `attach(device)` gives the device the next button and returns its number: 1, 2, 3 and so on. One device may have several buttons.
- `press(button)` turns the device off if it is on, otherwise on. It returns the new state, `on` or `off`, or `no-button` when there is no such button.
- `allOff()` turns off the devices that are on and returns how many that were.

Devices are **also switched without the panel**. So the panel must ask the device for its state.

The program has a device of its own, `Fan`, which is only `Switchable` and counts the calls of `turnOn` and `turnOff`. `press` calls exactly one of them once. `allOff` never calls `turnOff` on a device that is already off.

In JavaScript a device plays a role when it has the methods. You may remove `Device`. In Python the methods are `turn_on`, `turn_off`, `is_on`, `set_level` and `all_off`.
