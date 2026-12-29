**Count the stretches after which the meter shows exactly `T`.** Two stretches are different if they start or end at different judges. Write the function `countStretches(a, target)` (in Python and C: `count_stretches`) that returns this count.

A score meter starts at `0`. When the next judge gives mark `v`, the meter does not add it: it shows **`v` minus what it showed before**. The `n` judges sit in a row, and judge `i` gives `a[i]`. Pick any stretch of neighbouring judges, reset the meter to `0`, and let them mark from left to right.
