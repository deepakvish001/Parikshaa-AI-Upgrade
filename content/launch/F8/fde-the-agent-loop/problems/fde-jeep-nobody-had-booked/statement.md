Write an agent's last message from its tool results: what is really booked.

A trip planner agent ran out of steps after writing "Now I will book the jeep to Chandratal." The family took this for a booking, and no jeep came.

**Write `last_word(parts, trace)`.** `parts` are the trip's parts in order. `trace` is what happened, in order:

- `{"from": "model", "text": ...}`: what the model wrote; it proves nothing.
- `{"from": "tool", "part": name, "did": "search", "hold", "book" or "cancel", "ok": True or False, ...}`: a tool's result. A good `hold` has `ref` and `until`, a good `book` has `ref`, a failed result has `error`.

Read the results in order and keep the state of each part:

- A good `hold`, `book` or `cancel` sets it to held, booked or cancelled.
- A failed `hold` or `book` sets it to failed, **only if the part is not held or booked at that moment**. A failed `cancel` changes nothing.
- Any `search` only turns a part with no state into looked at.

**Return a list of lines.** The first is `I could not finish this plan. 1 of 3 parts are booked.` with your numbers. Then one line for each part, in order:

- `Jeep: booked, reference J-12.`
- `Jeep: held until 18:00, not booked, reference J-12.`
- `Jeep: cancelled.`
- `Jeep: not booked, the last try failed: sold out.` (the last `error`)
- `Jeep: only looked at, not booked.`
- `Jeep: not started.`
