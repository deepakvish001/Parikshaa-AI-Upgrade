A hostel makes a duty chart with `students` rows and `nights` columns. Students and nights are numbered from `0`. Student `i` is on duty on night `i + shift` only, if that night exists; `shift` may be negative. A `1` marks a duty and a `0` marks a free night.

**Write `duty_chart(students, nights, shift)`.** Return a NumPy array of shape `(students, nights)` and dtype `int64` holding this chart.

The program around your function prints the chart and then the number of nights on which nobody is on duty.
