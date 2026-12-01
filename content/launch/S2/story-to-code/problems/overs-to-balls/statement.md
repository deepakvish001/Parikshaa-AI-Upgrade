Meena keeps the scorebook for her cricket club in Chennai. At the end of the season she wants the **total overs bowled by the club**, so she adds up every spell in her book.

In cricket an over has **6 balls**. A spell is written as `overs.balls`: `3.4` means 3 full overs and 4 more balls, which is 22 balls. The balls part is always 0 to 5, because 6 balls already make the next over. So `3.4` is **not** the decimal number 3.4: `0.4 + 0.4` is 8 balls, which is `1.2`, not `0.8`.

In the input each spell is given as two integers `o b`. **Print the total of all spells in the same `overs.balls` form.**

Write it with two functions:

- `totalBalls(overs, balls)` gets the array of overs and the array of balls, one box per spell, and returns the total number of balls;
- `asOvers(total)` turns a number of balls back into the `overs.balls` text, for example 62 balls into `10.2`.

The program around them reads the input and prints the text. Every spell has at least 1 ball. If the total is a whole number of overs, print `.0`, for example `10.0`.
