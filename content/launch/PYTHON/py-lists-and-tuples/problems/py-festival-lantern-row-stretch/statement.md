For a festival, lanterns hang in one row. Each lantern is a number, its colour code. Workers often take down a stretch of lanterns and hang a new set in the same place. The new set can be longer, shorter or empty.

**Write the function `replace_part(row, start, end, new)`.** Positions count from `1`. Take out the lanterns from position `start` to position `end`, both included, and put the lanterns of the list `new` there, in order. When `end = start - 1`, nothing is taken out, and `new` goes in just before position `start`.

The function returns nothing: it changes `row` itself. The program around it is written for you and reads **the same list** after every change.
