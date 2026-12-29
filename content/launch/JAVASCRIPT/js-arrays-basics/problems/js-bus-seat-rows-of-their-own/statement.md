**Write `makeSeats(rows, cols)`.** It returns a seat chart: an array of `rows` rows, each row an array of `cols` seats, with `"."` in every free seat.

Booking a seat later changes `chart[r][c]`, and **only that one seat** may change.

The program around your function books seats one by one. A booking of a free seat writes the passenger's letter and prints `ok`; a booking of a taken seat prints `taken`. At the end it prints the chart.
