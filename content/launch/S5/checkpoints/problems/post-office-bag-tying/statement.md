At the Nagpur post office, mail bags reach the sorting room one by one. Every bag has a **grade**. Each new bag is put on top of the pile.

If the top two bags of the pile now have the same grade `g`, they are tied together into one bag of grade `g + 1`, which stays on top. This repeats as long as the top two grades are equal. Only after that does the next bag arrive.

**Find the pile after the last bag has arrived.**

Write the function `tieBags(grades)` (in Python and C: `tie_bags`) that returns the grades of the pile from bottom to top.
