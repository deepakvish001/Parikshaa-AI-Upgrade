**Write a class `Board` that tells how many minutes away the next bus is, even when the tracking service is ill, and says how good the number is.**

The program makes one `Board(track, timetable, fresh, stale, pause)`.

- `track(stop)` asks the tracking service. It returns whole minutes (0 means the bus is here) or raises `TrackDown`.
- `timetable` is a dict: for every stop, the minutes to show when nothing better is known.

It then calls `minutes(now, stop)`, with `now` in seconds, never going back. Return a pair: the minutes and a mark, one of the texts `"fresh"`, `"stale"` and `"default"`. Take the first step that gives an answer:

1. **A new copy.** A copy of this stop that is at most `fresh` seconds old: return it with the mark `fresh`. Do not call `track`.
2. **The service.** Call `track(stop)` once. If it answers, keep the answer as this stop's copy, taken at `now`, and return it with the mark `fresh`.
3. **An old copy.** A copy of this stop that is at most `stale` seconds old: return it with the mark `stale`.
4. **The timetable.** Return the stop's number from `timetable` with the mark `default`.

**The pause.** After a call of `track` fails at second `f`, step 2 is skipped for **all** stops as long as `now - f` is less than `pause`.

Only an answer of `track` is a copy. Its age is always counted from the second it was taken, however often it is shown.

**In Java, C++ and JavaScript.**

- Java: the service is an object, `tracker.track(stop)`, and `TrackDown` is an exception you must catch. `timetable` is a `Map`. From `minutes` return `new Shown(minutes, mark)`.
- C++: `track` is a function that throws `TrackDown`, `timetable` a `map`. `minutes` returns a `pair`.
- JavaScript: `track` throws `TrackDown` too, `timetable` is a `Map`. `minutes` returns an array `[minutes, mark]`.
