Every morning one child becomes the class monitor. A child gets one ticket for each helpful act, so `tickets[i]`, the number of tickets of child `i`, may be 0, 1 or many. More tickets mean a better chance.

All tickets lie in one long row: first those of child 0, then those of child 1, and so on. Child `i` owns one **stretch** of the row, from $start_i$ to $end_i$. With $T$ tickets in all, the row is $T$ long.

Each day a computer gives a random number $u$, at least 0 and less than 1. We walk to the place $u \cdot T$ in the row. The monitor is the child $i$ with

$$start_i \le u \cdot T < end_i$$

So a place exactly on a border belongs to the stretch that **begins** there. A child with 0 tickets has no stretch and is never the monitor.

**Write `pick_monitors(tickets, u)`.** `tickets` is a 1-D array of whole numbers and `u` a 1-D float array, one number for each day. Return a 1-D array with the index of the monitor of each day, counting children from 0. Tickets are not used up: every day uses the same row. The largest tests have 40,000 children and 40,000 days, and going through all the children again for every day is too slow for them.

The program around your function reads the cases and prints the results.
