Gupta ji runs a small kirana shop. Every evening he writes one line in his ledger for the day. Each entry on the line is an amount of money: a **positive** amount came in, a **negative** amount went out. A busy day has many entries; a day when the shop was shut has an **empty line**.

Gupta ji's nephew types the ledger into a file. Now Gupta ji wants two things:

- for every day, **how many entries** it has and **their sum**;
- **which day had the largest sum**.

Write three functions:

- `parseLine(line)` gets the text of one line and returns a **new list** with its numbers (an empty list for an empty line);
- `sumOf(nums)` returns the sum of a list;
- `bestLine(sums)` returns the number of the day (counted from 1) with the largest sum.

No line says how many numbers it has, so **read each day as one whole line**.

- An empty line is a day with 0 entries and sum 0.
- A sum can be as big as 10^13 or as small as -10^13, so it needs 64 bits.
- If several days share the largest sum, print the **first** of them.
