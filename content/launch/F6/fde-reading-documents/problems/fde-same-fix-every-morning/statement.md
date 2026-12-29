Remember the corrections people make to a model's readings, and use them again for the same supplier once enough papers agree.

A supplier of a customs broker writes `TPE` where the port wants `Taiwan`, and a clerk corrects it every morning. A first memory learned too much: one total, `1240` corrected to `1340`, spoiled every honest 1240.

**Write the class `Memory(habits, proof)`.** `habits` lists the fields in which a supplier has fixed ways of writing, such as the origin, but not the total. `proof` is the number of papers that must agree.

**`fix(paper_id, field, value)`**: a person has corrected this field on this paper, which was shown before.

- For one field of one paper only the **latest** fix counts.
- To the fix belong the supplier and **what the model had read** in this field when the paper was last shown before the fix. The screen may have shown something else.

**`show(paper)`** gets a paper as the model has read it, `{"id", "supplier", "fields"}`. `fields` maps a field to its text or to `None`. The same paper can be shown again and be read differently. **Return for each field `{"value", "by"}`**, by the first rule that fits:

1. `"person"`: there is a fix for this field of this very paper. Take its value, whatever the model reads now.
2. `"habit"`: the field is in `habits`, the model has read a text (not `None`), and a value is **remembered** for it (see below).
3. `"model"`: what the model has read.

**Remembered:** take all fixes that count for the same supplier and field, on any paper, where the model had read the same text. A value is remembered when at least `proof` different papers have it, even if it is the very text that was read. Of several, the one on the most papers wins; if they are equal, the one fixed last.
