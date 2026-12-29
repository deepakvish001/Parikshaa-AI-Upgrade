Work out what each pupil's doubt cost, from the log of model calls and the vendor's price list.

An online tuition company has a homework helper. It often calls the model more than once until a doubt is solved, and the founder asks: "What does **one doubt** cost us?"

**Write `doubt_costs(calls, prices)`.** `prices` holds, for each model, its prices in paise **for a million tokens**: `input`, `output`, and for some models `cached`. Each call is a dict with `doubt`, `model` and `usage`:

- `usage["input"]`: all the tokens that were sent.
- `usage["cached"]`: how many **of these** were in the vendor's cache. It may be missing or `None`, which means 0.
- `usage["output"]`: the tokens that came back.
- `usage` itself is `None` when the call broke off: its cost is not known, do not guess.

Cached tokens cost the `cached` price, the other input tokens the `input` price. If a model has no `cached` price, its cached tokens cost the `input` price. A `cached` price of `0` is a real price: free.

**Return a dict from each doubt in the log to `{"cost": ..., "unmeasured": ...}`:**

- `cost`: the sum of tokens times price, **not divided by a million**, a whole number.
- `unmeasured`: the number of its calls without usage. A doubt with only such calls is there too, with cost 0.
