A supplier of a customs broker writes `TPE` where the port wants `Taiwan`. The model reads `TPE`, quite rightly, and Rehana corrects it. The next morning she corrects it again. The first try at a memory was worse. It learned a total that she had corrected once, `1240` to `1340`, and from then on changed every honest 1240. And when a remembered value was itself corrected, it learned nothing at all.

**Write the class `Memory(habits, proof)`.** `habits` is a list of the fields in which a supplier has fixed ways of writing, such as the origin, but not the total. `proof` is the number of papers that must agree before anything is remembered.

**`fix(paper_id, field, value)`**: a person has corrected this field on this paper, which was shown before. For one field of one paper only the **latest** fix counts, the earlier ones are forgotten. Together with the fix belong the supplier and **what the model had read** in this field when the paper was last shown before the fix. That may differ from what stood on the screen.

**`show(paper)`** gets a paper as the model has read it, `{"id", "supplier", "fields"}`, where `fields` maps a field to its text or to `None`. The same paper can be shown again, and the model may read it differently then. Return for each field `{"value", "by"}`, by the first rule that fits:

1. `"person"`: there is a fix for this field of this very paper. Its value counts, whatever the model reads now.
2. `"habit"`: the field is in `habits`, the model has read a text (not `None`), and it is **remembered** what this supplier means by it. Take all fixes that count, on any paper of the same supplier, for the same field, where the model had read the same text. A value is remembered when at least `proof` different papers have it. If there are several such values, the one on the most papers wins; if they are equal, the one that was fixed last. It is a habit even if it is the very text that was read.
3. `"model"`: what the model has read.
