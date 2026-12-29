**Write a class `PermitService` that gives out parking permits for a ward, on a store that sometimes fails.**

The program makes a new `PermitService(store)` for **every** call, so whatever must be remembered has to be in the store:

- `store.read(key)` returns the value under this key, or `None`; keys are strings. At most 4 reads a call.
- `store.write(changes)` takes a dict from keys to values and saves all of it at once, or nothing.

A `write` may raise `StoreDown`: either nothing was saved, or all was saved and only the answer got lost. You cannot tell which. Let the error out; do not try again. The app then repeats the request later.

So a call that changes something makes exactly 1 `write`. A call that changes nothing makes none.

`now` is a day number and never goes back. A permit given on day `now` for `days` days is valid while the day is less than `now + days`; on day `now + days` it is over. A plate has at most one valid permit at a time.

**`issue(now, request, plate, days)`** returns the first of these that fits:

1. A permit was given for this `request` id before: return that permit's id if `plate` and `days` are the same as then, otherwise `"mismatch"`. This holds for ever, even if the permit is over or cancelled.
2. The plate has a valid permit `P7`: return `"already P7"`.
3. Give a new permit and return its id. The ids are `"P1"`, `"P2"`, `"P3"` and so on, with no gap: if a permit was not saved, the next one gets its number.

Only a request that got a permit is remembered. Answering `already` or `mismatch` saves nothing. A request that has only heard `already` is judged like a new one when it comes again.

**`check(now, plate)`** returns the id of the plate's valid permit, or `"none"`.

**`cancel(now, permit)`** ends a valid permit at once and returns `"cancelled"`; the plate may get a new one on the same day. If the permit does not exist, is over or is already cancelled, it returns `"not valid"`. So repeating a `cancel` that was saved, but lost its answer, returns `"not valid"`.
