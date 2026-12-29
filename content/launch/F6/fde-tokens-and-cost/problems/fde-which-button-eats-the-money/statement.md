The homework helper has a few buttons: `photo` (send a photo of the sum), `hint`, `check-my-answer`, `note-to-parents`. The model's bill has doubled, and the product head wants to know which button to work on first. Her own list says "safety-check costs the most", but no pupil ever pressed a button with that name: it is a call that the helper makes by itself.

One press starts one call, and that call can start others: reading the photo, a safety check, a second try. Those can start more. **All this money belongs to the button that was pressed.**

**Write `spend_by_button(calls)`.** Each call is a dict with `id`, `cost` in paise, and perhaps:

- `parent`: the `id` of the call that started this one. When it is missing or `None`, a pupil started this call by pressing a button.
- `button`: the name that the call was logged with. Trust it only on a call that a pupil started. Inner calls often carry a name of their own, such as `safety-check`.

A call goes under `"unknown"` when the pupil's call at the top has no `button` (missing, `None` or `""`), or when the way up ends at a parent that is not in the log. The log is written when calls end, so a parent often stands **after** its children.

Return a list with one dict for each button that has calls:

- `button`; `cost`, the sum; `presses`, the number of calls that pupils started;
- `per_press`, cost divided by presses to the nearest paisa, a half goes up; `None` without presses.

Sort by `cost`, largest first, equal costs by the button's name. `"unknown"` always comes last.
