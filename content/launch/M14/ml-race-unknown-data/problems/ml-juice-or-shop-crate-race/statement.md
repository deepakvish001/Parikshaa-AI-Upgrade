Predict for each new fruit crate whether the old judge would say "shop" (`1`) or "juice" (`0`).

**Write `sort_crates(train, label, fresh)`.** `train` is an `(n, d)` float array, `label` holds `n` values 0 or 1, `fresh` is `(m, d)`. Return `m` whole numbers, 0 or 1.

About the data: column headings are unknown; some columns run in hundredths, others in thousands. No single column shows much, and a straight-line rule on all of them is hardly better than a coin. Ramdin says: "I do use the numbers, and I use the same rule all day." Now and then he says the wrong word. All numbers are above 0, and a column may be the same for every crate. Every case is a new notebook: other columns, units and rule.

$$\text{accuracy} = \frac{\text{fresh crates with the right word}}{\text{all fresh crates}}$$

**The bar: accuracy of at least `0.85`** over all fresh crates of the input file. His slips count too, so nobody reaches 1 on most files. Any method is allowed; your output need not match.
