Decide each field when the papers of a shipment disagree, by a rank of papers and not by majority.

For one container, a customs broker's invoice and bill of lading said 4820 kg net, the packing list 4280. The program let the majority win, but the port weighs by the packing list.

**Write `settle(papers, ranks)`.** A paper is a dict with `kind`, `revision`, `text` and `readers`. Two models have read each paper. `readers` holds for each one a dict from field to value; a field that was not found is missing or `None`. `ranks` maps each field to the kinds of paper that count for it, the most important first.

**Which papers.** Of each kind only the paper with the **highest** `revision` counts. The older ones are void, also for a field on which the new one says nothing.

**What a paper says.** A value counts only if its words stand in the paper's `text`, one after the other, as whole words: `820` does not stand in `net 4820 kg`. For one field, the paper

- is **silent** if no value counts;
- **says** the value if both readers' values count and are the same, or only one reader's value counts;
- is **torn** if two different values count.

**Who wins.** Go through the kinds of the field's rank. The first paper that is not silent decides. If it is torn, nobody else may decide in its place.

**Return** a dict with, for each field of `ranks`, `{"value", "from", "against"}`:

- `value`: what the deciding paper says, or `None` if it is torn or there is none;
- `from`: the kind of the deciding paper, also if it is torn, or `None`;
- `against`: the kinds further down in the rank that say another value or are torn, in the order of the rank. If the deciding paper is torn, this list is empty.
