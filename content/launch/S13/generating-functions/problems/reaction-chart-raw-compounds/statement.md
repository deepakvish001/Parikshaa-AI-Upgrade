A lab has `n` compounds with the numbers `1` to `n`. A **reaction chart** shows which compound is used to make which other compound:

- between two different compounds there is either no arrow, or exactly one arrow in one of the two directions;
- every arrow is marked with one of `c` catalysts;
- the arrows never form a loop: you cannot follow arrows from a compound and come back to it.

A compound with **no arrow coming in** is a **raw compound**. A compound without any arrows is raw too.

**For every `r` from `1` to `n`, count the charts with exactly `r` raw compounds, modulo `998244353`.** Two charts are different if between some two compounds the arrow, its direction or its catalyst is different.

Write the function `countCharts(n, c)` (in Python and C: `count_charts`) that returns these `n` numbers.
