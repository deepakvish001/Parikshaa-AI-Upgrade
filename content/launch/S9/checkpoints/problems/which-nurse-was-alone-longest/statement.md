**Find the nurse who was alone for the most minutes in total, and that number of minutes.** If several have the same total, take the smallest number.

There are `n` nurses. Nurse `i` is on duty from minute `s[i]` up to, but not including, minute `e[i]`. Shifts can overlap in any way.

A nurse is **alone** during a minute if that nurse is on duty and nobody else is.

Write the function `loneliest(n, s, e)` that returns the nurse's number (from 1) and the minutes.
