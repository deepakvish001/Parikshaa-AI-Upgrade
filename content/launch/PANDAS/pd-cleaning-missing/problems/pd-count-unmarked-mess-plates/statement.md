The hostel mess keeps a register with one entry per student: how many plates the student took today. Some entries were never filled in.

In pandas an unfilled number is a **missing value**, shown as `NaN`. An entry of `0` is filled in: the student took no plate.

**Write `count_blank(plates)`. `plates` is a pandas Series of numbers. Return how many of its values are missing.**

The given program reads the registers, builds each Series, calls your function and prints the result.
