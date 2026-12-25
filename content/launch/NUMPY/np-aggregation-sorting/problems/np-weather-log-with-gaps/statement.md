A district has `h` weather stations. For `d` days each station notes its noon temperature, but sometimes the sensor fails and writes `x`. The log is a table with one row per day and one column per station. The program turns every `x` into `NaN`.

**Write `summarise(temps)`.** `temps` is a float NumPy array of shape `(d, h)`. Return two things.

1. A list with one tuple `(count, mean, hottest)` for every station, in order: the number of real readings, their mean, and the day (from `1`) of the highest one. If several days share it, take the earliest. A station with no reading gives `(0, 0.0, 0)`.
2. The day (from `1`) whose **average over the readings present that day** is the highest. Days with no reading are skipped; ties go to the earliest day. If the whole log is empty, this is `0`.
