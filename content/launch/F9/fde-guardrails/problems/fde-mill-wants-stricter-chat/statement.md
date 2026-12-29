Build one customer's guard rules from our base rules and the customer's wishes.

An insurance chat serves many companies. A cotton mill wants questions about wages stopped; others do not. No customer may switch off a rule that the law asks for, and no wish may show up at another customer.

**Write `rules_for(base, layers)`.** `base` is a dict from a rule's name to a dict with:

- `level`: `"off"`, `"warn"` or `"stop"`, from weak to strict.
- `locked`: `True` if the law asks for this rule.
- `words`: the list of words that it looks for.

`layers` is the customer's list, for example first the plan, then the company. A layer is a dict with `name` and `rules`; `rules` maps a rule's name to its wishes, any of `level`, `drop` and `add`.

Start from the base. Take the layers in order, and the rules of a layer in the order of the dict:

1. If `base` does not have the rule, refuse it with the reason `"unknown"` and go on with the next.
2. `level`, if the key is there, sets the level. `None` means **back to the level in the base**, not "off". A **locked** rule may never go below its level **in the base**: refuse that with the reason `"level"` and keep the present level. Being less strict than an earlier layer is fine.
3. `drop` lists words to take out. Ignore a word that is not there. For a **locked** rule a word of the base cannot be dropped: refuse it with the reason `"word"`, once for each such word.
4. `add` lists words to put in, after the dropping. Never put a word in twice.

**Return a pair**: a dict of all base rules, each with `level` and `words`, and the list of refusals in the order in which they happened. A refusal is a list of three texts: the layer's name, the rule, the reason.

The same `base` serves the next customer. **Leave it exactly as it was.**
