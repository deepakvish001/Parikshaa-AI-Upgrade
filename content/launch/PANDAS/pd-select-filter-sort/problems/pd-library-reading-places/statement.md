A library ran a reading contest. The table `readers` has one column, `pages`, and its rows are in the order the readers signed up. More pages is better.

Every certificate needs four numbers:

- `place`: 1 plus the number of readers who read **more** pages.
- `shelf`: 1 for the highest page count, 2 for the next different page count, and so on, with no gaps.
- `share`: the readers, listed from most pages to fewest, hold the positions 1, 2, 3, ... . Equal readers get the average of the positions they hold.
- `token`: a different number for everyone. More pages gets a smaller token; among equal pages, the one who signed up earlier gets the smaller token.

**Write `certificate_numbers(readers)`.** Return a DataFrame with the columns `place`, `shelf`, `share` and `token`, one row for each reader, in the same order.
