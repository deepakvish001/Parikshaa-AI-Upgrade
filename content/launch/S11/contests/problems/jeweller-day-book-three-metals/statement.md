Each of `n` days has three amounts: grams of **gold**, **silver** and **copper**. **Count the well ordered stretches.**

A stretch is one or more days in a row. It is **well ordered** if, adding up only its days, it has **at least as much gold as silver**, and **at least as much silver as copper**.

Two stretches are different if they start or end on different days, even if their totals are the same.

Write the function `goodStretches(n, gold, silver, copper)` that returns the count.
