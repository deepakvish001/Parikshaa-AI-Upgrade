Find the value of each field on a page, and the exact place in the text where it stands.

A customs broker's clerk wants to click a field of an invoice and see its place light up.

The text keeps the columns of the page. A **cell** is a piece of a line with no two spaces side by side in it and no space at its ends. `Invoice No:  LX-20   Date` has three cells.

**Write `find_fields(lines, labels)`.** `labels` maps each field to the ways its label is written.

A cell is a **label cell** when it is one of these labels alone, or the label, then at most one space, then a `:`, with or without text after it. Capital letters do not matter. So `Date of arrival: 4 May` is no label cell for `Date`.

Look at the label cells of a field from the top down, and in a line from left to right. The value is:

1. the text after the `:` in the same cell, without spaces at its ends, if there is any;
2. else, if the cell has a `:`, the **next cell** of the same line;
3. else, without a `:`, the cell in the line **directly below** that shares at least one column with the label cell; the leftmost if there are several.

If the cell found in 2 or 3 is a label cell of **any** field, it is no value, and no other cell takes its place. If a place gives no value, go on to the field's next label cell.

**Return** a dict with, for each field, `{"value", "line", "start", "end"}`, so that `lines[line][start:end]` is `value`, or `None` if no value was found.
