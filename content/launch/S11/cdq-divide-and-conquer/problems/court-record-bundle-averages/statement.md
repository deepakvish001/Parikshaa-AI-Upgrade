`n` case files stand in a row. File `i` has `x_i` pages and has been waiting for `y_i` days.

A **bundle** is a group of files that stand next to each other. A bundle is good only if all of these hold:

- it has at least `K` files;
- its **average** number of pages is at least `P`;
- its **average** number of waiting days is at least `Q`.

Averages are exact, without rounding. **Count the good bundles.** Two bundles are different if their first file or their last file differs.

Write the function `countBundles(x, y, K, P, Q)` (in Python and C: `count_bundles`) that returns the count.
