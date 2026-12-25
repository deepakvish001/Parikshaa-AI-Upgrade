A post office has `n` clerks. Every clerk is an object `{ name, total, collect }`, and all of them share **one** function `collect`.

**Write the function `collect(coins)`.** It is called as `clerk.collect(coins)`. It adds every number of the array `coins` to the `total` of that clerk, and returns a **report function** with no parameters.

The report function returns the string `name total` of the clerk it was made for, with the total **at the time the report is called**. It must give the same clerk's line when it is called on its own, as `report()`, and when it is put into another clerk's object and called from there.

The program around your function is written for you.
