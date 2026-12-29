**Write the class `SchoolMorning`**, so that one call opens the gates, lights the rooms and rings the bell.

Three classes are given, above your part. Each school has its own three objects:

- `Gates`: `isOpen()` says whether the gates are open, `open()` opens them.
- `Lights`: `isOn(room)` says whether the light of a room is on, `on(room)` switches it on.
- `Bell`: `ring(times)` rings the bell.

You write:

- `SchoolMorning(gates, lights, bell, rooms)`: works with these three objects. The rooms are `1` to `rooms`.
- `start()` does the morning in this order:
  1. It opens the gates, only if they are not open.
  2. It switches on the light of every room that is dark, from room `1` upwards.
  3. It rings the bell `3` times with one call `ring(3)`. This happens at every start.

  It returns how many lights it switched on.

The guard and the teachers also use the gates and the lights by hand, without your class. So ask the objects how things stand at every `start()`.

The given objects write down each `open`, `on` and `ring`, so an extra call is seen. There may be several schools at the same time.

In Python the methods are `is_open` and `is_on`.
