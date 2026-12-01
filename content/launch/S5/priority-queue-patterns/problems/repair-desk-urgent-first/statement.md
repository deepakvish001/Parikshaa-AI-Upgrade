Imran runs a one-man mobile repair desk in a busy market in Hyderabad. Phones come in all day. Phone `j` (phones are numbered `1` to `n` in the order of the input) arrives at minute `a[j]`, needs `d[j]` minutes of work, and has an **urgency** `u[j]`: a bigger number is more urgent (a doctor's phone is more urgent than a game console).

Imran always works on the waiting phone that comes **first** in this order:

1. the **higher urgency**;
2. on equal urgency, the **earlier arrival**;
3. on equal arrival too, the **smaller phone number**.

If a phone arrives that comes before the phone on his table, he **pauses** the current repair at once, puts that phone back in the waiting line with the minutes it still needs, and starts the new one. A paused phone continues later from where it stopped. If a phone arrives at the very minute a repair ends, that repair counts as finished first, so it is not a pause. When no phone is waiting, Imran sits idle until the next one arrives. At minute 0 the desk is free.

The **waiting time** of a phone is its finish minute minus its arrival minute minus its work `d[j]`: all the minutes it was in the shop but not on the table.

**For each day, print the phone numbers in the order Imran finishes them, and on a second line the total waiting time of all phones and the number of pauses.**

There are `t` days (test cases). Write the function `runDesk(a, d, u)` (in Python and C: `run_desk`) that returns the finish order, the total waiting time and the number of pauses for one day. Times go up to about `10^11` minutes, so playing the day minute by minute is far too slow, and so is searching the whole waiting line for every choice. The total waiting time can pass `2147483647`: use 64-bit integers.
