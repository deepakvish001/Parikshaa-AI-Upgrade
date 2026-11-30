Asha runs a chaat stall at the Diwali mela in Jaipur for `n` days. Every evening she writes two numbers in her notebook: what the day **cost** her (stall rent, oil, potatoes, the helper's wage) and what she **earned**. The **profit** of a day is `earned − cost`. On a slow day the profit is **negative**, and on a day that only covers its costs it is **exactly 0**.

When the mela is over, her brother asks three questions:

- **What is the total profit** of all `n` days? It may be negative.
- **Which was the best day**: the day with the largest profit? If several days share the largest profit, give the **first** of them. Days are numbered from 1.
- **What is the longest run of profit days**: the most days **in a row** with profit **greater than 0**? A day with profit 0 is not a profit day, so it breaks a run. If no day made a profit, the answer is 0.

Write it with four functions:

- `buildProfit(cost, earn)` returns a new array: box `i` holds the profit of day `i`;
- `totalProfit(profit)` returns the total;
- `bestDayIndex(profit)` returns the **index** of the best day (the first one on a tie);
- `longestRun(profit)` returns the length of the longest run of profit days.

The program around them reads the input and prints the total, the best day number (`index + 1`) and the longest run, on one line. Costs and earnings go up to 10^9, so the total needs a 64-bit integer.
