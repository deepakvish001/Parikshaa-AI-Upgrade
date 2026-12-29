"Leaves turn yellow from the edge." One agronomist of the crop advice line says it is a lack of water, the second says manure, the third says a pest. The AI helper can be marked on this question only when the line itself knows the right answer. So Meera and the agronomists agreed on an order of rules.

**Write `settle(question, experts, senior)`.** `question` has `q`, `crop` and `votes`, a list of `{"who": ..., "label": ...}`; nobody votes twice on one question. `experts` is a dict from a crop to the name of its expert; some crops have none. `senior` is one name.

A vote with the label `unsure` is **no opinion**: leave it out before every rule. Then the first rule that gives a label wins:

1. **majority**: there are at least two opinions, and **more than half** of them say the same label.
2. **expert**: the expert for the question's crop has given an opinion. Her label is taken.
3. **senior**: the senior has given an opinion. That label is taken.
4. **open**: nothing helps. The label is `null`, and the question stays out of the set until someone looks at it.

Return `{"label": ..., "how": ...}`, where `how` is the name of the rule.
