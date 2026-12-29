Write the class `Chart`, which books or cancels several train seats in one request so that the request happens **completely or not at all**.

A coach has seats `1` to `n`. The chart is a string of `n` characters: `.` for a free seat, or the passenger's capital letter.

- `Chart(int n)`: all seats free;
- `const string& seats() const`: the chart;
- `int sold() const`: the number of seats taken;
- `void book(const vector<int>& list, const string& names, Printer& printer)`: seat `list[i]` goes to `names[i]`;
- `void cancel(const vector<int>& list, Printer& printer)`: the listed seats become free.

Both work through the list in order. For each entry:
1. if there is no such seat, throw `std::out_of_range`;
2. if the seat is taken (for `book`) or free (for `cancel`), counting the earlier entries of this request, throw `std::logic_error`;
3. call `printer.print(seat)`, which may throw.

If anything is thrown, the chart and `sold()` must be exactly as before the request, and the exception must reach the caller unchanged. Tickets already printed stay printed; the printer counts them.

The rest is written: it makes the printer jam on a chosen call and prints the result, chart, seats sold and tickets printed after every request.
