**Find the number of alarm episodes and the number of readings in the longest one.**

There are `n` temperature readings, in tenths of a degree (`1005` means 100.5 degrees). The alarm has two limits `high` and `low`, with `low < high`, and starts **off**. At every reading:

- if it is off and the reading is `high` or more, it turns **on**;
- if it is on and the reading is `low` or less, it turns **off**;
- otherwise it stays as it is.

A reading **rings** if the alarm is on right after it. An **episode** is a longest block of ringing readings.

Write the function `watchAlarm(n, high, low, t)` (in Python and C: `watch_alarm`) that returns these two numbers.
