A customs broker's program reads fields from papers, and the model says with each value how sure it is, from 0 to 100. The owner decided: "Whatever is above 90 goes to the port without a look." After a week it was clear that this number means something else for every field. Tariff codes at 96 were often wrong. Invoice numbers at 70 were always right, and three clerks had checked them for nothing.

The clerks have kept what they checked. `history` is a list of `{"field", "sure", "right"}`: a field, how sure the model was, and whether its value was right.

**Write `plan_review(history, papers, limit, least)`.** Return a dict with `bars` and `check`.

**`bars`** has for each field of the history its **bar**: the lowest `sure` that was seen for this field and for which the entries of this field with **that `sure` or more** are

- at least `least` in number, and
- wrong in at most `limit` out of 1000 of them. Exactly `limit` is allowed.

If no `sure` of the field does it, the bar is `None`.

**`check`** has for each paper, by its `id`, the fields that a person must check, in alphabetical order. `papers` is a list of `{"id", "fields"}`, and `fields` maps a field to `{"value", "sure"}`. A field must be checked when

- its value is `None`, however sure the model is that nothing is there, or
- its bar is `None`, or it has no history at all, or
- its `sure` is below its bar.
