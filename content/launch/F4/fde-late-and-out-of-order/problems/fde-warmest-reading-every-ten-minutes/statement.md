Find the warmest reading of each time window, when readings come late and a closed window cannot change.

A vaccine depot must show an inspector one row for every ten minutes of its trucks' readings. The first program closed each row too early, and a truck at +9 degrees did not appear.

**Write `warmest_rows(messages, size, wait, ahead)`.** `messages` are in the order in which they came, each a dict: `id`, `at` (the minute when it came), `made` (the minute when the box measured) and `temp`. A row covers the minutes `start` to `start + size - 1`, where `start` is a multiple of `size`. For each message:

1. If `made > at + ahead`, the box has a **wrong clock**: put the `id` into `clock` and do nothing else with it.
2. `newest` is the greatest `made` so far, without the messages of rule 1. The row that begins at `start` is **closed** as soon as `newest ≥ start + size + wait`, with or without a reading.
3. If the message's own row is closed, put the `id` into `late`. Otherwise its reading counts in that row.

**Return a dict:**

- `rows`: the closed rows with a reading, in the order of time, each a dict with `start`, `count` (how many readings) and `warmest`;
- `open`: the `start` of every row with a reading that is not closed at the end, in the order of time;
- `late` and `clock`: ids in the order in which they came.
