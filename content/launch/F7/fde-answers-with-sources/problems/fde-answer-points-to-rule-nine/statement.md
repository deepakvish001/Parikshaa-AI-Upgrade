**Write `tidy_marks(answer, count)`: remove unreal source marks from a model's answer and number the rest from 1.**

A university's helper sends `count` sources, numbered from 1, and the model writes marks such as `[2]`. One answer pointed to `[9]`, which was never sent.

- A **mark** is a `[`, then one or more whole numbers with commas between them, then a `]`. Spaces may stand around the numbers. `[3]`, `[1,4]` and `[ 2, 3 ]` are marks; `[see rule 4]` and `[]` are ordinary text.
- A number in a mark is **real** if it is from 1 to `count`.

Rules:

1. Real numbers become 1, 2, 3, … in the order in which they first appear. The same source keeps the same new number.
2. A mark keeps only its real numbers, renumbered, in their order, each once: `[1, 3]`, with a comma and one space.
3. A mark without a real number is taken out, with the spaces directly before it.
4. All other text stays as it was.

**Return a dict:** `answer`, the new text; `sources`, the old numbers in the order of their new ones; `unreal`, the numbers in marks that are not real, each once, smallest first.
