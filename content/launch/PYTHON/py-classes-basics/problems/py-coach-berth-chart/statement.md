A train has two coaches, `A` and `B`. Each coach has a chart of the berths that are booked. A berth is a whole number.

**Write the class `BerthChart`.** A new chart is empty. It must have:

- `book(b)`: book berth `b`. Return `True`, or `False` if it was booked already.
- `cancel(b)`: free berth `b`. Return `True`, or `False` if it was not booked.
- `len(chart)`: how many berths are booked.
- `b in chart`: whether berth `b` is booked.
- `chart[i]`: the booked berth at position `i` when the booked berths stand **from the smallest number to the largest**. Positions start at `0`. A negative `i` counts from the end, so `chart[-1]` is the largest. If there is no such position, raise `IndexError`.

The program around the class is written for you. It runs `q` commands, each on coach `A` or `B`:

- `book c b` and `cancel c b` print `yes` or `no`.
- `has c b` prints `yes` or `no`.
- `len c` prints the count.
- `get c i` prints `chart[i]`, or `none` on `IndexError`.
- `all c` runs `for b in chart` and prints the berths on one line, or `empty` when the chart has none.
