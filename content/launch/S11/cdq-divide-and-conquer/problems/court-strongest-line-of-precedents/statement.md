A lawyer searches the record room for old judgments. There are `n` of them, listed in order of date. Judgment `i` was given by a court of level `a_i`. It has an **authority** `s_i`, a **length** `t_i` in pages, and a **value of its own** `w_i`, which may be negative (an awkward judgment can hurt a case).

She builds a **line of precedents**: one or more judgments, taken in date order (she may skip any), where **the court level never goes down** from one chosen judgment to the next.

The strength of a line is:

- the sum of `w_i` over the chosen judgments, plus
- for every two neighbours in the line, the **authority of the earlier one times the length of the later one**.

**Find the largest strength of a line.**

Write the function `strongestLine(a, s, t, w)` (in Python and C: `strongest_line`) that returns this number.
