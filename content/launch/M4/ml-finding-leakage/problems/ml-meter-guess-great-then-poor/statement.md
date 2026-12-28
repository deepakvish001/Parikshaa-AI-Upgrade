An office in Mysuru guesses at six every morning how many units each electricity meter will use **that day**. The guess rests on one number: the average of the meter's last days.

Each old reading is a row: the meter's number, the day (a whole number) and the units used on that day. For row $i$ and a window of `w` days, the number should be

$$a_i = \frac{1}{|K_i|} \sum_{k \in K_i} u_k$$

Here $u_k$ is the units of row $k$, and $K_i$ holds the rows $k$ of the **same meter** whose day lies from $day_i - w$ to $day_i - 1$, both included. $|K_i|$ is how many rows that are. If there is no such row, the answer for row $i$ is the given number `empty`.

- The rows come in **no order**, and the answers must stay in the order of the rows.
- The window counts **days**, not rows. A day without a reading is simply missing.
- A meter may have several rows for one day. Each of them counts as a row.

The editor holds a program that somebody wrote for this. It runs without an error, but the office has two complaints:

- on the old rows the guesses were nearly perfect; used live at six in the morning, they are poor;
- meters already have an average on day 0, the first day of all, when nothing can be known.

**Find the mistakes and repair `past_average(meter, day, units, w, empty)`.** The first three are 1-D arrays of equal length. Return a 1-D float array with one number for each row. Do not change the inputs.
