For one container, a customs broker had an invoice that says 4820 kg net, a packing list that says 4280 and a bill of lading that says 4820. The program let the majority win. The port weighs by the packing list, and the container stood there for nine days. So the broker wrote down which paper counts for which field.

**Write `settle(papers, ranks)`.** A paper is a dict with `kind`, `revision`, `text` and `readers`. Two models have read every paper, and `readers` holds what each one found: a dict from field to value, where a field that was not found is missing or `None`. `ranks` maps each field to the kinds of paper that count for it, the most important first.

**Which papers.** A supplier may send a paper again. Of each kind only the paper with the **highest** `revision` counts. The older ones are void, also for a field on which the new one says nothing.

**What a paper says.** A reader sometimes makes a value up. A value counts only if its words stand in the paper's `text`, one after the other, as whole words: `820` does not stand in `net 4820 kg`. Then the paper, for one field,

- is **silent** if no value counts,
- **says** the value if both readers' values count and are the same, or only one reader's value counts,
- is **torn** if two different values count.

**Who wins.** Go through the kinds of the field's rank. The first paper that is not silent decides, however many others say something else. If it is torn, nobody else may decide in its place: a person must look.

Return a dict with, for each field of `ranks`, `{"value", "from", "against"}`:

- `value`: what the deciding paper says, or `None` if it is torn or if there is no deciding paper;
- `from`: the kind of the deciding paper, also if it is torn, or `None`;
- `against`: the kinds further down in the rank that say another value or are torn, in the order of the rank. If the deciding paper is torn, this list is empty.
