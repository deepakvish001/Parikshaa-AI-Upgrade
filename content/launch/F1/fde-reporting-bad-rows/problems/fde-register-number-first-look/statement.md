**Write `profile(cells, first_row, empty_words, rare)`**: describe a whole column by the shapes of its values, and point to the rows that look unusual.

A head clerk says all register numbers look the same: "three letters, a slash and four digits." Look at the column before you write a rule from that sentence.

`cells` is the column from top to bottom. A cell is a text, a whole number or `None`. `first_row` is the sheet's row number of `cells[0]`.

Read a cell like this:

1. A number becomes the text of its digits, so `118` and `"118"` are the same value.
2. Spaces at the start and end are taken off.
3. `None`, only spaces, and any text in `empty_words` are **empty**. For `empty_words`, which are in small letters, capitals make no difference. All other cells are **filled**.

The **shape** of a value has one sign for each character: `9` for a digit `0` to `9`, `A` for a letter `A` to `Z`, `a` for a letter `a` to `z`, `*` for any character outside ASCII. Every other character stands for itself. `KVM/0118` has the shape `AAA/9999`.

**Return a dict**:

- `filled`, `empty`: how many cells of each kind;
- `different`: how many different values the filled cells have (here capitals **do** matter);
- `spaced`: how many filled cells had a space at the start or end;
- `shapes`: one `[shape, count, example]` for each shape, largest count first, equal counts by the shape's text in Python's order. The example is the first value with that shape;
- `look`: the row numbers of the filled cells with a rare shape, from top to bottom. A shape is rare when its count is **less than** `rare` percent of the filled cells.
