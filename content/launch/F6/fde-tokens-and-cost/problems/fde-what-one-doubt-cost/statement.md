An online tuition company has a homework helper: a pupil sends a doubt, and the helper talks to a language model, often more than once, until the doubt is solved. The founder asks one question: "What does **one doubt** cost us?" Her engineer sends you the log of the calls and the vendor's price list.

**Write `doubt_costs(calls, prices)`.** `prices` holds, for each model, its prices in paise **for a million tokens**: `input`, `output`, and for some models `cached`.

Each call is a dict with `doubt`, `model` and `usage`:

- `usage["input"]`: all the tokens that were sent. `usage["cached"]`: how many **of these** the vendor already had in its cache; it may be missing or `None`, which means 0. `usage["output"]`: the tokens that came back.
- Cached tokens cost the model's `cached` price, and the other input tokens its `input` price. A model whose price list has no `cached` gives no discount: its cached tokens cost the `input` price. A `cached` price of `0` is a real price: free.
- `usage` is `None` when the call broke off and nobody knows what it used. Its cost is not known; do not guess.

Return a dict from each doubt in the log to `{"cost": ..., "unmeasured": ...}`. `cost` is the sum of tokens times price, **not divided by a million**: a whole number of millionths of a paisa. `unmeasured` is the number of its calls without usage. A doubt with only such calls is there too, with cost 0.
