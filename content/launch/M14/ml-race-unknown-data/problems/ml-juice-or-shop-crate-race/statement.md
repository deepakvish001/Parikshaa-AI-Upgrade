Old Ramdin at the fruit mandi looks at a crate and says "shop" (`1`) or "juice" (`0`). His notebook holds `d` numbers for each crate, but the headings of the columns are smudged. Some columns run in hundredths, others in thousands.

His helpers have already tried. A chart of any single column against his word shows almost nothing, and a straight-line rule on all the columns is hardly better than a coin. Ramdin says: "I do use the numbers, and I use the same rule all day." Now and then he says the wrong word by mistake.

**Write `sort_crates(train, label, fresh)`.** `train` is an `(n, d)` float array, `label` holds `n` values 0 or 1, and `fresh` is an `(m, d)` array of crates he has not judged. Return `m` whole numbers, 0 or 1: the word you expect for each fresh crate.

Every case is a new notebook: other columns, other units, another rule. All numbers are above 0, and a column may even show the same number for every crate. Your score is taken over all fresh crates of the whole input file together:

$$\text{accuracy} = \frac{\text{fresh crates with the right word}}{\text{all fresh crates}}$$

**The bar: accuracy of at least `0.85`.** Ramdin's own slips are counted too, so nobody reaches 1 on most files. Any method is allowed, and your output need not match the one shown.

The program around your function reads the cases and prints your answers.
