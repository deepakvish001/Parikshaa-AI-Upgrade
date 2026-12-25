A railway coach has seats `1` to `n`. Its chart is a string of `n` characters: `.` for a free seat, or the capital letter of the passenger. A family books or cancels several seats in one request. A request must happen **completely or not at all**, whatever goes wrong in the middle.

**Write the class `Chart`:**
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

The program around your class is written for you. It makes the printer jam on a chosen call, and after every request it prints the result, the chart, the seats sold and the tickets printed so far.
