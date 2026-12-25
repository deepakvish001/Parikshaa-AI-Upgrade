The college fest has a strange score meter. It starts at `0`. When the next judge gives the mark `v`, the meter does not add it. It shows **`v` minus what it showed before**.

The `n` judges sit in a row, and judge `i` will give the mark `a[i]`. You may pick any stretch of judges who sit next to each other, reset the meter to `0`, and let them give their marks from left to right.

**Count the stretches after which the meter shows exactly `T`.** Two stretches are different if they start or end at different judges.

Write the function `countStretches(a, target)` (in Python and C: `count_stretches`) that returns this count.
