A ward keeps the shifts of `n` nurses. Nurse `i` is on duty from minute `s[i]` up to, but not including, minute `e[i]`. Shifts can overlap in any way.

A nurse is **alone** during a minute if she is on duty and nobody else is. The matron wants to thank the nurse who was alone for the most minutes in total.

**Find that nurse and her number of alone minutes.** If several nurses have the same total, take the one with the smallest number.

Write the function `loneliest(n, s, e)` that returns the nurse's number (from 1) and the minutes.
