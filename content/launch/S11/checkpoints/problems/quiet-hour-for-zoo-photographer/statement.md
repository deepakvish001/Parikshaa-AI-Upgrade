A zoo day is a clock of `T` minutes, numbered `0` to `T - 1`. After minute `T - 1` comes minute `0` again, and every day is the same.

There are `n` animals. Animal `i` sleeps from minute `a` up to minute `b`: it is asleep in minutes `a, a+1, ..., b-1` and awake at `b`. If `b < a`, the sleep goes past the end of the day into the next one.

A photographer wants all animals awake together for as long as possible.

**Find the largest number of minutes in a row in which no animal is asleep.** The stretch may run past the end of the day.

Write the function `longestAwake(T, sleeps)` (in Python and C: `longest_awake`) that returns this number.
