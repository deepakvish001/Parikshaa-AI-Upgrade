Maintain a reservation chart of three nested dictionaries: `chart[train][coach][seat]` is the passenger's name. The chart must hold **no empty dictionary**: a train or a coach is in it only while it has at least one booked seat.

**Write two functions.**

- `book(chart, train, coach, seat, name)` books the seat and returns `True`. If the seat is already booked, it changes nothing and returns `False`.
- `cancel(chart, train, coach, seat)` frees the seat and returns the name that was on it. If that seat is not booked, it changes nothing and returns `None`.

`train`, `coach` and `name` are strings, `seat` is an integer. The program around your functions reads the chart directly to print reports.
