**Write the class `Timetable`**, a day's plan that is checked once, when it is built, and never changes after that, although the list it was built from goes on changing.

The class `Period` is given: the open fields `subject`, `start` and `end`, times in minutes. A period covers the minutes from `start` up to, but not including, `end`. The class is not to be changed.

`Timetable(periods)` takes a list of `Period` objects in any order. It throws an error when

- a period has `start` equal to or above `end`, or
- two periods share a minute. A period may start at the minute where another ends.

The error is `ValueError` in Python, `IllegalArgumentException` in Java, `invalid_argument` in C++ and `Error` in JavaScript. An empty list is fine. A subject may come more than once. In C++ all these lists hold `shared_ptr<Period>`.

- `at(minute)` returns the subject of the period that covers this minute, or `free`.
- `busy()` returns the number of minutes covered by periods.
- `periods()` returns a list of `Period` objects, the earliest start first.

**The caller's list stays the caller's.** The constructor must not change it, not even its order. After the building the program goes on adding, deleting and editing periods in its list, and it also edits the `Period` objects that `periods()` gave it. Nothing of this may change the timetable.
