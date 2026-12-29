Split `n` guests into tables of at most `s` people so that the total happiness is as large as possible.

You have as many tables as you like, each seats **at most `s` guests**, and every guest sits at exactly one table.

For each two guests `i` and `j` there is a number `like[i][j]`. If they share a table, the happiness changes by that number, which can be negative. Guests at different tables add nothing.

**Return the largest total happiness of a seating.**

Write the function `happiestSeating(like, s)` (in Python and C: `happiest_seating`) that returns it.
