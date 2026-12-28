**Find the bug.** The school has a batch (a stack) of class photos in one array `photos` with 4 axes:

`(b, h, w, c)` = (photos, rows, columns, colours)

One dot of a photo is called a **pixel**. Each pixel holds `c` numbers side by side, one for each colour, for example red, green and blue.

The new photo program wants the colour axis second: `(b, c, h, w)`. So for every photo it wants `c` **planes**. A plane is a table of `h` rows and `w` columns that holds one colour only.

The starter has a function `colours_first(photos)` that somebody wrote in a hurry. It gives no error, and the returned shape is right. For photos with one colour everything looks fine. But for colour photos the red plane also holds green and blue numbers, and the faces cannot be recognised.

**Repair `colours_first(photos)`.** The colour `k` of the pixel at row `i`, column `j` of photo `p` must stand in the returned array at photo `p`, plane `k`, row `i`, column `j`. Do not change `photos`.

The program around your function reads the cases and prints the results.
