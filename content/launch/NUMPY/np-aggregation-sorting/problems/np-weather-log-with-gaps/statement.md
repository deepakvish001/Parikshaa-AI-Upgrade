**Write `summarise(temps)`.** `temps` is a float NumPy array of shape `(d, h)`: one row per day, one column per station, with `NaN` where the sensor failed (an `x` in the log). Return two things.

1. A list with one tuple `(count, mean, hottest)` for every station, in order: the number of real readings, their mean, and the day (from `1`) of the highest one. If several days share it, take the earliest. A station with no reading gives `(0, 0.0, 0)`.
2. The day (from `1`) whose **average over the readings present that day** is the highest. Days with no reading are skipped; ties go to the earliest day. If the whole log is empty, this is `0`.
