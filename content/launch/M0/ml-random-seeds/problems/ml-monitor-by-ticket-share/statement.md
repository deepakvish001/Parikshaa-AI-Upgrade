For each day's random number `u`, return the child who is picked, where a child's chance is proportional to their tickets.

`tickets[i]`, the number of tickets of child `i`, may be 0, 1 or many. All tickets lie in one long row: first those of child 0, then those of child 1, and so on. So child `i` owns one **stretch** of the row, from $start_i$ to $end_i$, and the row is $T$ long, with $T$ tickets in all.

$u$ is at least 0 and less than 1. Go to place $u \cdot T$ in the row. The picked child $i$ has

$$start_i \le u \cdot T < end_i$$

So a place exactly on a border belongs to the stretch that **begins** there. A child with 0 tickets is never picked.

**Write `pick_monitors(tickets, u)`.** `tickets` is a 1-D array of whole numbers and `u` a 1-D float array, one number per day.

**Return a 1-D array with the index of the picked child of each day**, counting from 0. Tickets are not used up: every day uses the same row.

The largest tests have 40,000 children and 40,000 days, so going through all children again for every day is too slow. The surrounding program reads the cases and prints the results.
