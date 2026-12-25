At a festival the stage host reads out messages from a **source**. `source.next()` gives a promise of `{ value, done }`, and it may take long, never answer, or reject. `source.return()` tells the source that nobody will ask again.

**Write `async function* untilQuiet(source, ms, clock)`.** It yields the source's values one by one.

- Ask `source.next()` only when your reader asks you for a value, never earlier.
- If that answer does not come within `ms` after **this ask**, finish normally. An answer at exactly `ms` is in time. The time the reader holds a value does not count.
- If the source says `done: true`, finish. If it rejects, let the same error reach the reader.
- If **you** stop before the source ended (silence, or the reader leaves early), call `source.return()` exactly once. If the source ended by itself (done or error), do not call it.
- Use only `clock.setTimeout(f, delay)` and `clock.clearTimeout(id)`. No timer of yours may be left when you hand over a value or finish.

The program around your function reads several streams, runs them together and prints what each reader saw.
