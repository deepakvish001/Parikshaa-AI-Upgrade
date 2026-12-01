Selvi runs the car parking outside a railway station in Chennai. At the gate she writes down the time each car comes in, and when it leaves she writes the exit time. Times are on a 24-hour clock as `HH:MM`, like `09:05` or `18:40`, and every car leaves on the same day it came.

The parking fee is:

- **20 rupees for the first hour**. A car pays this even if it stays only a few minutes, or **0 minutes**;
- after the first hour, **10 rupees for every started half hour**. So 1 minute past the first hour already costs one more half hour.

For example, a stay of 61 minutes costs `20 + 10 = 30`, a stay of 90 minutes also costs 30, and a stay of 91 minutes costs 40.

**Print the fee of every car.**

Write the function `parkingFees(enter, leave)`. It gets two arrays of `HH:MM` strings of the same size: `enter[i]` is when car `i` came in and `leave[i]` is when it left. It returns a new array with the fee of each car, in the same order. The program around it reads the input and prints that array on one line with single spaces.

Remember that an hour has 60 minutes, so from `11:50` to `12:20` is 30 minutes. An exit time is never earlier than its entry time.
