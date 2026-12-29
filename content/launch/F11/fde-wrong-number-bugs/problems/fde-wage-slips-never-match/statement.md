The bakers of a chain are paid by the minute, and a baker who works at night gets something extra. At the end of the month each of them gets a slip in whole rupees.

**What the customer saw.** "Ramesh keeps a notebook. He counts Rs 2,232 for five shifts, and his slip says Rs 2,230. Salma's slip is Rs 3 too high. It is never much and it is almost never right. Only those whose shifts are full hours have no complaint."

**`month_slip(worker)` should** work like this. `worker` is a dict with `rate` (paise for an hour), `extra` (percent), `fund` (percent), `advance` (rupees already paid out) and `shifts`. Each shift has `minutes`, and `night`: how many of these minutes were at night.

- A minute is worth a sixtieth of `rate`. A night minute is worth `extra` percent more.
- The month's earning is the exact sum over all minutes. **It is never rounded by itself.**
- `pay` is the month's earning in whole rupees, a half goes up.
- `fund` is `fund` percent of the month's **exact** earning, in whole rupees, a half goes up.
- `in_hand` is `pay - fund - advance`. It may be below zero, when the advance was too large.

Return a dict with `pay`, `fund`, `advance` and `in_hand`. `half_up(x, d)` divides whole numbers and rounds, and is right.

The program runs. **Find what is wrong and repair `month_slip`.**
