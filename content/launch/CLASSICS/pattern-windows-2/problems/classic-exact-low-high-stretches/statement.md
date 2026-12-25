A railway engineer records the speed of a train once every kilometre. The readings are `a[0], a[1], ..., a[n-1]`. A **stretch** is one or more readings that stand next to each other.

The engineer is testing the line. A stretch passes the test only when its **slowest** reading is exactly `lo` **and** its **fastest** reading is exactly `hi`.

**Count the stretches that pass the test.** Two stretches are different if they start or end at different places, even when their readings look the same.

Write the function `countStretches(a, lo, hi)` (in Python and C: `count_stretches`) that returns the number.
