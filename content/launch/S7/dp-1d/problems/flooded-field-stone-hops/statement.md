Sukhi's paddy field is full of water after irrigation. A row of `n` stepping stones crosses it, numbered `0` to `n-1`. The string `field` shows each stone: `.` means the stone is dry, `#` means it is under water.

Sukhi starts on stone `0` and wants to reach stone `n-1`. **Each hop goes forward by at least `lo` and at most `hi` stones**, and he may only land on dry stones. Stone `0` and stone `n-1` are always dry.

**Count the different ways to cross.** Two ways are different if the stones he lands on differ. Give the count modulo `1000000007`.

Write the function `countCrossings(field, lo, hi)` (in Python and C: `count_crossings`) that returns this count.
