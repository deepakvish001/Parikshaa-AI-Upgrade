**Write the class `HomeTheatre`**, which starts a film evening with one call and ends it with another, in the opposite order.

These classes are given, above your part:

- `Lights`: `level()` returns the brightness from 0 to 100, `dim(level)` sets it.
- `Machine`: `isOn()`, `on()`, `off()`. The projector and the sound are both a `Machine`.
- `Player`: `play(film)`, `stop()`.

You write `HomeTheatre(lights, projector, sound, player)` with two methods:

- `start(film)` does four steps: `dim(10)`, projector on, sound on, `play(film)`. A machine that is on already gets no call. Returns true. If an evening is running already, it does nothing and returns false.
- `stop()` does the opposite: the player's `stop()`, sound off, projector off, lights back.
  - A machine is switched off only if this evening's `start` switched it on **and** it is still on.
  - The lights go back to the level they had just before this evening's `start`.
  - Returns true. If no evening is running, it does nothing and returns false.

An evening runs from a `start` that returned true to the next `stop`, whatever people do by hand. They may change the lights and the machines at any time, without your class. `dim` is called once at every start and every stop, even if the level is the same.

The given objects write down each call that changes something. There may be several halls at once. In Python, `isOn` is `is_on`.
