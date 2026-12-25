A festival runs for several days. Each day has a list of the stalls that opened. A stall is a tuple `(name, coupons, complaints)`: coupons collected and complaints received.

**Write `day_board(stalls)`** for one day. It returns a tuple of three things:
1. the total coupons of the day;
2. the name of the **busiest** stall: most coupons; if equal, fewer complaints; if still equal, the one listed **first**;
3. the name of the **calmest** stall: fewest complaints; if equal, more coupons; if still equal, the one listed **last**.

A day with no stalls gives `(0, "NONE", "NONE")`. Do not change the list. The program around your function is written for you.
