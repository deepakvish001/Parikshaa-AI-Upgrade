**Write the classes `WallClock`, `AlarmClock` and `House`.** An alarm clock is a clock and an alarm at once; a house uses each side without knowing about the other.

A time is a minute of the day, `0` to `1439`; after `1439` comes `0`. Two interfaces are given (in JavaScript a class simply has the methods):

- `Clock`: `now()` returns the time, `advance(minutes)` lets that many minutes go by.
- `Alarm`: `wakeAt(minute)` sets the alarm, `off()` switches it off, `takeRings()` returns how often it rang since the last `takeRings()` and starts again from 0.

Your classes:

- `WallClock(start)` is a `Clock`. It begins at the time `start`.
- `AlarmClock(start)` is a `Clock` **and** an `Alarm`. It begins with the alarm off. While the alarm is set, it rings each time the clock arrives at that minute, **every day again**, so one long `advance` may ring many times. Setting the alarm to the present time does not ring now. A new `wakeAt` replaces the old one. Neither `wakeAt` nor `off` forgets rings that were not taken yet.
- `House()` has five methods:
  - `addClock(clock)` and `addAlarm(alarm)`. **A device is used only for what it was added as**; one device may be added as both.
  - `advance(minutes)`: advances every added clock once.
  - `times()`: the times of the added clocks, in the order of adding.
  - `rings()`: takes the rings of all added alarms and returns the sum.

The program has devices of its own: `SlowClock` is only a clock, `DoorBell` is only an alarm.

In Python the methods are `wake_at`, `take_rings`, `add_clock` and `add_alarm`.
