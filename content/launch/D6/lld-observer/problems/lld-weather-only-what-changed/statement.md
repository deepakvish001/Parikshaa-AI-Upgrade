**Write the classes `Station` and `Screen`**, so that every display is told only what changed, and only the parts it asked for.

A part is a word such as `temp` or `wind`. The class `Change(part, value)` and the interface `Display` with `update(changes)` are given.

- `Station()` knows no readings and no displays.
  - `subscribe(display, parts)`: the display now asks for these parts too, besides those it had. A part it already had changes nothing.
  - `unsubscribe(display, parts)`: the display no longer asks for these parts. Parts it never had are ignored.
  - `measure(readings)` gets a map from part to new value. A part has changed if its value is new or differs from the last one measured. Each display with at least one changed part it asked for gets **one** `update`, with exactly those changes, **alphabetical by part**. The others get no call. It returns how many displays were told.
- `Screen()` is a display. `update(changes)` keeps the newest value of each part. `lines()` returns the parts it was ever told as `part=value`, alphabetical.

Displays are told in the order of subscribing. Whoever has no parts left is out, and stands at the end when it subscribes again. Subscribing sends nothing. The station remembers every reading, even when nobody asks for it.

Each display gets a list of its own: the program's display `Tape` empties the list it was given. The program also uses one list of parts and one map of readings again and again, and empties them after each call.
