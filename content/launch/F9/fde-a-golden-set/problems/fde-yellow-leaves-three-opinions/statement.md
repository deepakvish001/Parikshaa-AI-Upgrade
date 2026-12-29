Settle the right label of a question from the votes of several people, by a fixed order of rules.

Leaves turn yellow: one agronomist of a crop advice line says lack of water, the second manure, the third a pest. The AI helper can be marked on this question only when the line knows the right answer.

**Write `settle(question, experts, senior)`.**

- `question` has `q`, `crop` and `votes`, a list of `{"who": ..., "label": ...}`, at most one from each person.
- `experts` maps a crop to the name of its expert. Some crops have none.
- `senior` is one name.

A vote with the label `unsure` is **no opinion**: leave it out before every rule. Then the first rule that gives a label wins:

1. **majority**: there are at least two opinions, and **more than half** of them say the same label.
2. **expert**: the expert for the question's crop has given an opinion. Take that label.
3. **senior**: the senior has given an opinion. Take that label.
4. **open**: nothing helps. The label is `null`.

**Return `{"label": ..., "how": ...}`**, where `how` is the name of the rule.
