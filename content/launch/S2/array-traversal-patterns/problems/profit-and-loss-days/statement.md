**Print the total profit, the total loss and the net result of `n` days.**

Each day's result in rupees is positive (profit), negative (loss) or `0`. The loss is written as a positive amount, and the net is total profit minus total loss.

Write two functions:

- `totalProfit(a)` returns the sum of the days above 0;
- `totalLoss(a)` returns the sum of the days below 0, as a positive amount. A day of `-450` adds `450`.

The surrounding program prints `profit`, `loss` and `profit - loss` on one line. The totals can be much bigger than one day, so use 64-bit numbers. The net can be negative.
