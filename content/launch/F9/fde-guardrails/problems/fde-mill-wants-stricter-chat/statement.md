Companies buy group cover for their workers, and each wants the insurance chat a little different. A cotton mill wants every question about wages stopped. A software firm wants the rule about rude words gone. Two things must never happen: that a customer switches off a rule which the law asks for, and that the mill's wish shows up at the software firm. Last month both did.

`base` is a dict of our own rules: the name, and a dict with

- `level`: `"off"`, `"warn"` or `"stop"`, from weak to strict,
- `locked`: `True` if the law asks for this rule,
- `words`: the list of words that it looks for.

A customer has a list of **layers**, for example first the plan, then the company. A layer is a dict with `name` and `rules`; `rules` maps the name of a rule to its wishes, any of `level`, `drop` and `add`.

**Write `rules_for(base, layers)`.** Start from the base. Go through the layers in order, and inside a layer through its rules in the order of the dict. For each rule:

1. If `base` does not have the rule, refuse it with the reason `"unknown"` and go on with the next rule.
2. `level`, if the key is there: a level sets it. `None` means **back to the level in the base**, not "off". A **locked** rule may never go below its level **in the base**: refuse that with the reason `"level"` and keep the level as it is. (Being less strict than an earlier layer is fine.)
3. `drop`, a list of words to take out. A word that is not there is ignored. For a **locked** rule a word that stands in the base cannot be dropped: refuse it with the reason `"word"`, once for each such word.
4. `add`, a list of words to put in, after the dropping. A word that is there already is not put in twice.

Return a pair: the finished rules (a dict of all base rules, each with `level` and `words`), and the list of refusals, each a list of three texts (the name of the layer, the rule, the reason), in the order in which they happened.

The same `base` is used for the next customer. **Leave it exactly as it was.**
