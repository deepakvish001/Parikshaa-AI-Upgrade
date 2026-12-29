At a customs broker, Mr. Kutty checks the fields that the program took from an invoice before they go to the port. "I cannot trust a number", he says, "if I must search the whole page for it." He wants to click a field and see its place light up. So every value needs its place in the text, and the value must be exactly what stands there.

The text of the page keeps its columns. A **cell** is a piece of a line with no two spaces side by side in it and no space at its ends. `Invoice No:  LX-20   Date` has three cells.

**Write `find_fields(lines, labels)`.** `labels` maps each field to the ways its label is written. Return a dict with, for each field, `{"value", "line", "start", "end"}`, so that `lines[line][start:end]` is `value`, or `None`.

A cell is a **label cell** when it is one of these labels alone, or the label, then at most one space, then a `:`, with or without text after it. Capital letters do not matter. So `Date of arrival: 4 May` is no label cell for `Date`.

Look at the label cells of a field from the top down, and in a line from left to right. The value is:

1. the text after the `:` in the same cell, without spaces at its ends, if there is any;
2. else, if the cell has a `:`, the **next cell** of the same line;
3. else, without a `:`, the cell in the line **directly below** that shares at least one column with the label cell; the leftmost if there are several.

In 2 and 3 a label cell of **any** field is no value: that box was left empty. If a place gives no value, go on to the field's next label cell.
