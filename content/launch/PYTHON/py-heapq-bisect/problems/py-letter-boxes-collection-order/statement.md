Merge the collection times of `k` letter boxes into one timetable. Each box is emptied at minute `start`, then every `step` minutes, **for ever**.

**Write the function `timetable(streams)`.** `streams` is a list of iterators; each gives pairs `(minute, box_name)` with rising minutes and never ends. **Return an iterable** that gives all their pairs in order of minute. When two boxes share a minute, the box that stands **earlier in the list** comes first.

The program around the function takes only the first `m` pairs of your result and prints them. A solution that tries to read a whole stream will never finish.
