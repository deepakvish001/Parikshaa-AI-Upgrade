Answer without a model: find the first rule that fits a bag, and fill in its sentence.

An airline's model providers were down, and its bag chat said only "Error". The bag desk has written a sheet of rules: which sentence to send for which kind of bag.

**Write `rule_answer(rules, bag)`.** `bag` is a dict of fields. A rule is a dict with `"name"`, `"when"` and `"say"`. It fits when both are true:

1. **Every condition in `when` holds.** `when` maps a field of the bag to what is wanted there: one value, a list of values of which any one will do, or `None`, which wants **no** value.
2. **Every place in `say` can be filled.** A place is a field's name in braces, such as `{city}`. If the bag has no value for one of them, the rule does not fit.

A bag has no value for a field when the field is missing or is `None`. The number `0` is a value.

Fill each place with the bag's value as it is, also when that value holds braces itself.

The last rule has an empty `when` and no places, so one rule always fits.

**Return `{"rule": its name, "text": the filled sentence}` for the first rule, from the top, that fits.**
