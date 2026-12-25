In a hospital ward, patients press the call button many times. The nurse's bell should ring **once for a burst of presses** of one bed, not for every press.

**Write `makeBell(wait, maxWait, setTimer, clearTimer, ring)`.** It returns an object with three functions:

- `press(bed)`: a press from this bed. If the bed is not waiting, a new burst starts.
- `cancel(bed)`: forget the burst of this bed, with no ring. If the bed is not waiting, do nothing.
- `pending()`: how many beds are waiting.

A burst ends by calling `ring(bed, count)`, where `count` is the number of presses in it. This happens when the bed was quiet for `wait` ms after its last press, or `maxWait` ms after the first press of the burst, **whichever comes first**. Beds do not affect each other.

`setTimer(fn, ms)` runs `fn` after `ms` milliseconds of the program's own clock and returns an id. `clearTimer(id)` stops it; an id that already ran is ignored. Do not use the real clock or `setTimeout`.

A timer that is due at the same millisecond as a press or a cancel runs **before** it.
