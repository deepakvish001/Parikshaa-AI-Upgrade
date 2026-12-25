A post office empties `k` letter boxes. Box number `i` is emptied at minute `start`, then every `step` minutes after that, **for ever**. The postmaster wants one timetable of all boxes together.

**Write the function `timetable(streams)`.** `streams` is a list of iterators; each gives pairs `(minute, box_name)` with rising minutes and never ends. Return an iterable that gives all their pairs in order of minute. When two boxes share a minute, the box that stands **earlier in the list** comes first.

The program around the function is written for you. It takes only the first `m` pairs of your result and prints them. A solution that tries to read a whole stream will never finish.
