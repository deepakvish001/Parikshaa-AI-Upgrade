You get the **cost** and the **earnings** of a stall for each of `n` days. The **profit** of a day is `earned − cost`. It can be **negative** or **exactly 0**. Answer three questions:

Write it with four functions:

- `buildProfit(cost, earn)` returns a new array: box `i` holds the profit of day `i`;
- `totalProfit(profit)` returns the total;
- `bestDayIndex(profit)` returns the **index** of the best day (the first one on a tie);
- `longestRun(profit)` returns the length of the longest run of profit days.

The program around them reads the input and prints the total, the best day number (`index + 1`) and the longest run, on one line. Costs and earnings go up to 10^9, so the total needs a 64-bit integer.
