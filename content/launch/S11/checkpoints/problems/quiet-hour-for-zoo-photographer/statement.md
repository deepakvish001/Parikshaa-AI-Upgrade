Find the largest number of minutes in a row in which no animal is asleep.

- A day has `T` minutes, numbered `0` to `T - 1`. After minute `T - 1` comes `0` again, and every day is the same.
- There are `n` animals. Animal `i` sleeps in minutes `a, a+1, ..., b-1` and is awake at `b`.
- If `b < a`, the sleep goes past the end of the day into the next one.

The stretch may run past the end of the day.

Write the function `longestAwake(T, sleeps)` (in Python and C: `longest_awake`). **Return that number.**
