In a school, a note can lead to more notes. Every note is an object `{ kind, text, next }`, where `next` is an array of notes.

**Write the function `deliver(note, log)`.** It arranges the delivery of one note:

- `kind` is `"now"`: the note is delivered at once, inside this call.
- `kind` is `"soon"`: the note is delivered in one microtask (`queueMicrotask` or one `.then`).
- `kind` is `"later"`: the note is delivered by a timer of 0 ms.

**Delivering** a note means: write `log(note.text)`, then call `deliver` for every note of `note.next`, in order. So a note is passed on only when its parent is delivered.

The program around it is written for you. Before any note it starts a monitor that writes `tick 1` to `tick a`, one microtask for each, and a clock that writes `minute 1` to `minute b`, one timer for each. Then it calls `deliver` for every note that has no parent, in order, and writes `script over`.
