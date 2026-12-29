On Sunday night both model providers were down for 50 minutes, and the airline's bag chat said only "Error". The tracing system was working all the time. Farida, who runs the bag desk, has now written a sheet of rules: which sentence to send for which kind of bag. No model is needed for that.

**Write `rule_answer(rules, bag)`.** Return `{"rule": its name, "text": the filled sentence}` for the **first** rule, from the top, that fits the bag.

A rule is a dict with `"name"`, `"when"` and `"say"`. It fits when both are true:

- **Every condition in `when` holds.** `when` goes from a field of the bag to what is wanted: one value, or a list of values of which any one will do, or `None`, which wants the bag to have **no** value there.
- **Every place in `say` can be filled.** A place is a field's name in braces, such as `{city}`. If the bag has no value for one of them, the rule does not fit, and you go on to the next rule.

A bag has no value for a field when the field is missing or is `None`. The number `0` is a value.

Fill each place with the bag's value as it is. Passengers type their own names, so a value may hold braces itself: leave them alone. The last rule of a sheet has an empty `when` and no places, so one rule always fits.
