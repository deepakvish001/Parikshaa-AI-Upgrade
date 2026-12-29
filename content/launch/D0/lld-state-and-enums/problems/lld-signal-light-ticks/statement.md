**Write the class `Signal`**, a traffic light that goes round three colours and holds each one for its own number of ticks.

The enum `Colour` is given: `RED`, `GREEN`, `YELLOW`. The light goes round in this order, and after `YELLOW` comes `RED` again.

- `Signal(red, green, yellow)`: the three numbers say how many ticks each colour is held. A new signal shows `RED`, with all its ticks left.
- `colour()` returns the colour that shows now, a constant of `Colour`.
- `left()` returns how many ticks this colour will still be held. It is never `0`.
- `tick()` lets one tick pass: `left()` goes down by one. When no tick is left, the next colour shows at once, with all its own ticks left. It returns nothing.
- `jump(colour)`: a police officer sets this colour by hand. It shows at once, **with all its own ticks left, also when it was showing already**. From there the light goes round as usual. It returns nothing.

Asking `colour()` or `left()` changes nothing. No clock is running: only `tick()` lets time pass.

The program around your class keeps the signals of several crossings and ticks them separately, so one must not touch another.

The names are the same in all four languages.
