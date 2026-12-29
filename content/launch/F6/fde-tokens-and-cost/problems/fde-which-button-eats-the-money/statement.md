Add up what each button of a homework helper costs, with all the model calls that one press starts.

The buttons are `photo`, `hint`, `check-my-answer` and `note-to-parents`. The bill has doubled, and the product head's list says "safety-check costs the most". But that is no button: the helper makes this call by itself.

One press starts one call. That call can start others, and those can start more. **All this money belongs to the button that was pressed.**

**Write `spend_by_button(calls)`.** Each call is a dict with `id`, `cost` in paise, and perhaps:

- `parent`: the `id` of the call that started this one. When it is missing or `None`, a pupil started this call by pressing a button.
- `button`: the name that the call was logged with. Trust it only on a call that a pupil started: inner calls often carry a name of their own, such as `safety-check`.

A call goes under `"unknown"` when the pupil's call at the top has no `button` (missing, `None` or `""`), or when the way up ends at a parent that is not in the log. A parent often stands **after** its children in the log.

**Return a list with one dict for each button that has calls:**

- `button`; `cost`, the sum; `presses`, the number of calls that pupils started;
- `per_press`, cost divided by presses to the nearest paisa, a half goes up; `None` without presses.

Sort by `cost`, largest first, equal costs by the button's name. `"unknown"` always comes last.
