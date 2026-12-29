From past checks, find how sure a model must be for each field, and list the fields of new papers that a person must check.

A customs broker's model says with each value how sure it is, from 0 to 100. This number means something else for every field: sure tariff codes were often wrong, and unsure invoice numbers were always right.

**Write `plan_review(history, papers, limit, least)`.**

- `history`: a list of `{"field", "sure", "right"}`, what the clerks checked: a field, how sure the model was, and whether its value was right.
- `papers`: a list of `{"id", "fields"}`, where `fields` maps a field to `{"value", "sure"}`.

**Return** a dict with `bars` and `check`.

**`bars`** has for each field of the history its **bar**: the lowest `sure` seen for this field for which the entries of this field with **that `sure` or more** are

1. at least `least` in number, and
2. wrong in at most `limit` out of 1000 of them. Exactly `limit` is allowed.

If no `sure` of the field does it, the bar is `None`.

**`check`** has for each paper, by its `id`, the fields to check, in alphabetical order. A field must be checked when

- its value is `None`, however sure the model is, or
- its bar is `None`, or it has no history at all, or
- its `sure` is below its bar.
