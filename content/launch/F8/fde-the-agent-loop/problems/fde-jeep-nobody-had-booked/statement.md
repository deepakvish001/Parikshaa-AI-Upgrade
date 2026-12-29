A planner agent for Spiti ran out of steps. The last thing it wrote was "Now I will book the jeep to Chandratal." The family read this as a booking and stood outside their hotel at five in the morning. No jeep came.

So the last message is now made by code. **Write `last_word(parts, trace)`.** `parts` are the names of the trip's parts in order. `trace` is what happened, in order:

- `{"from": "model", "text": ...}`: what the model wrote. It proves nothing.
- `{"from": "tool", "part": name, "did": "search", "hold", "book" or "cancel", "ok": True or False, ...}`: a tool's result. A good `hold` has `ref` and `until`, a good `book` has `ref`, and a failed result has `error`.

Read the results in order and keep the state of each part:

- A good `hold`, `book` or `cancel` sets it to held, booked or cancelled.
- A failed `hold` or `book` sets it to failed, but **only if the part is not held or booked at that moment**. A failed `cancel` changes nothing.
- A `search`, good or failed, only turns a part with no state at all into looked at.

Return a list of lines. The first is `I could not finish this plan. 1 of 3 parts are booked.` with your numbers. Then one line for each part, in order:

- `Jeep: booked, reference J-12.`
- `Jeep: held until 18:00, not booked, reference J-12.`
- `Jeep: cancelled.`
- `Jeep: not booked, the last try failed: sold out.` (the last `error`)
- `Jeep: only looked at, not booked.`
- `Jeep: not started.`
