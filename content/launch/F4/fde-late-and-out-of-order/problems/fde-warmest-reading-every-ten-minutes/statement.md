A vaccine depot must show an inspector one row for every ten minutes: the warmest reading of all its trucks. Once a row is printed it cannot change. The first program printed each row at the end of the ten minutes, and the readings that were still on the road were missing: a truck at +9 degrees did not appear.

**Write `warmest_rows(messages, size, wait, ahead)`.** `messages` are in the order in which they came. Each is a dict: `id`, `at` (the minute when it came), `made` (the minute when the box measured) and `temp`. A row belongs to the minutes `start` to `start + size - 1`, where `start` is a multiple of `size`. Handle each message like this:

1. If `made > at + ahead`, the box has a **wrong clock**: put the `id` into `clock` and do nothing else with this message.
2. Let `newest` be the greatest `made` so far, without the messages of rule 1. The row that begins at `start` is **closed** as soon as `newest ≥ start + size + wait`, whether or not it has a reading.
3. If the message's own row is closed, put the `id` into `late`. Otherwise its reading counts in that row.

Return a dict:

- `rows`: the closed rows that have a reading, in the order of time, each a dict with `start`, `count` (how many readings) and `warmest`;
- `open`: the `start` of every row that has a reading and is not closed at the end, in the order of time;
- `late` and `clock`: ids in the order in which they came.
