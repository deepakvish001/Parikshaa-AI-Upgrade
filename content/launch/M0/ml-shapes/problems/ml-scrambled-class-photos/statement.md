Repair `colours_first(photos)` so that it really moves the colour axis to the second place.

`photos` has 4 axes, `(b, h, w, c)` = (photos, rows, columns, colours). Each **pixel** (one dot) holds `c` numbers side by side, such as red, green and blue. The result must be `(b, c, h, w)`: for every photo, `c` **planes**, each a table of `h` rows and `w` columns of one colour only.

The starter function raises no error and returns the right shape, and photos with one colour look fine. But in colour photos the red plane also holds green and blue numbers.

**Find the bug and repair it.** The colour `k` of the pixel at row `i`, column `j` of photo `p` must be in the returned array at photo `p`, plane `k`, row `i`, column `j`.

Do not change `photos`. The surrounding program reads the cases and prints the results.
