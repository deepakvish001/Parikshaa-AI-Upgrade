Raghav trades fruit at a big mandi in Delhi. At the end of every day he writes one number in his diary, in rupees: a **positive** number if the day made a profit, a **negative** number if it made a loss, and `0` if he broke even.

At the end of the season he wants three numbers: the **total profit** (all profit days added up), the **total loss** (all loss days added up, written as a positive amount), and the **net result**, which is the total profit minus the total loss.

**Print the total profit, the total loss and the net result.**

Write two functions:

- `totalProfit(a)` returns the sum of the days above 0;
- `totalLoss(a)` returns the sum of the days below 0, as a positive amount. A day of `-450` adds `450`.

The program around them reads the input and prints `profit`, `loss` and `profit - loss` on one line. The totals can be much bigger than one day's result, so use 64-bit numbers. The net can be negative.
