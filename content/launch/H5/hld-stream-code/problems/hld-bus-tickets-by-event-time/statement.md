**Write a class `Tickets` that counts bus tickets for each route and time window, by the time of sale, although many sales reach you late.**

Sales come through a few **feeds**, one for each depot. A bus without signal sends its sales later, so the times in a feed can go back.

The program makes one `Tickets(feeds, size, late)`. Feeds are numbered from 0 and all are open at first. Times are whole seconds.

- **Window:** a sale at `time` belongs to the window that starts at `time - time % size` and ends at start + `size`; the end itself is outside.
- **Mark:** for each open feed take the largest `time` it has sent so far. The mark is the smallest of these values, minus `late`. While some open feed has sent nothing, there is no mark and no window is final. When all feeds are closed, every window is final.
- **Final:** a window is final when its end is less than or equal to the mark.

Write three methods:

- `add(feed, route, time)` takes one sale. If its window is already final, change nothing and return `False`. Otherwise count it and return `True`. Only the window decides: a sale older than the mark still counts if its window is not final.
- `close(feed)` says that this feed will send nothing more. From then on it does not count for the mark.
- `final()` returns the counts that have become final and were not returned before: a list of `(start, route, count)`, sorted by `start`, then by `route` as a number. A route without sales in a window does not appear. Nothing new: `[]`.

The program calls `final()` after each `add` and each `close`.

**In Java, C++ and JavaScript.**

- In Java and C++ the method is `finals`, because `final` is a word of the language in Java.
- Java and C++: it returns a list of `FinalCount`, each with `start`, `route` and `count`.
- JavaScript: `final` returns a list of `{ start, route, count }`.
