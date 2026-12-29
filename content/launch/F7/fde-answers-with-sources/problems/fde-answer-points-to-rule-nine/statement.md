Sarvodaya University's helper sends the model numbered sources, and the model writes marks such as `[2]` into its answer. A parent complained: the answer pointed to `[9]`, but only 4 sources were sent. The page also showed sources 2 and 4 under the answer, and people asked where 1 and 3 were.

**Write `tidy_marks(answer, count)`.** `count` is how many sources were sent; they are numbered from 1.

A **mark** is a `[`, then one or more whole numbers with commas between them, then a `]`. Spaces may stand around the numbers: `[3]`, `[1,4]` and `[ 2, 3 ]` are marks. `[see rule 4]` and `[]` are ordinary text.

A number in a mark is **real** if it is from 1 to `count`. Rewrite the answer:

- The real numbers get new numbers 1, 2, 3, … in the order in which they first appear in the answer. The same source always keeps the same new number.
- Every mark is written with its real numbers only, as new numbers, in the order they stood, each once: `[1, 3]`, with a comma and one space.
- A mark without any real number is taken out, together with the spaces directly before it.
- All other text stays exactly as it was.

Return a dict: `answer`, the new text; `sources`, the old numbers in the order of their new ones; `unreal`, the numbers in marks that are not real, each once, smallest first.
