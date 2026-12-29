"All our register numbers look the same," says the head clerk, "three letters, a slash and four digits." You have learned not to write a rule from such a sentence. First you look at the whole column.

**Write `profile(cells, first_row, empty_words, rare)`.** `cells` is the column from top to bottom. A cell is a text, a whole number (the spreadsheet made it one) or `None`. `first_row` is the sheet's row number of `cells[0]`.

Read a cell like this:

- A number is read as the text of its digits, so `118` and `"118"` are the same value.
- Spaces at the start and end are taken off.
- `None`, a text of nothing but spaces, and any text in `empty_words` are **empty**. Capital or small letters make no difference for `empty_words`, and its words are given in small letters. All other cells are **filled**.

The **shape** of a value has one sign for each character: `9` for a digit `0` to `9`, `A` for a letter `A` to `Z`, `a` for a letter `a` to `z`, `*` for any character outside ASCII. Every other character stands for itself. `KVM/0118` has the shape `AAA/9999`.

Return a dict:

- `filled`, `empty`: how many cells are filled and empty;
- `different`: how many different values the filled cells have (here capital and small letters **do** make a difference);
- `spaced`: how many filled cells had a space at the start or end;
- `shapes`: one `[shape, count, example]` for each shape, the largest count first, equal counts by the shape's text in Python's order. The example is the first value with that shape;
- `look`: the row numbers of the filled cells whose shape is rare, from top to bottom. A shape is rare when its count is **less than** `rare` percent of the filled cells.
