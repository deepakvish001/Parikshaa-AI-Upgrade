A bus has `rows` rows with `cols` seats in each. The booking program needs a seat chart: an array of rows, each row an array of seats, with `"."` in every free seat.

**Write `makeSeats(rows, cols)`.** It returns that chart. Booking a seat later changes `chart[r][c]`, and **only that one seat** may change.

The program around your function books seats one by one. A booking of a free seat writes the passenger's letter and prints `ok`; a booking of a taken seat prints `taken`. At the end it prints the chart.
