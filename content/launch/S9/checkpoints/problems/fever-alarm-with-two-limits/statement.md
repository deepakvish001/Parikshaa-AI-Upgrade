A bedside monitor takes `n` temperature readings, one after another. Readings are whole numbers in tenths of a degree, so `1005` means 100.5 degrees. The alarm has two limits, `high` and `low`, with `low < high`.

The alarm starts **off**. At every reading:

- if it is off and the reading is `high` or more, it turns **on**;
- if it is on and the reading is `low` or less, it turns **off**;
- otherwise it stays as it is.

A reading **rings** if the alarm is on right after that reading. An **episode** is a longest block of ringing readings.

**Find the number of episodes and the number of readings in the longest one.**

Write the function `watchAlarm(n, high, low, t)` (in Python and C: `watch_alarm`) that returns these two numbers.
