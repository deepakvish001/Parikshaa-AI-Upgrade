A museum needs a copy of its catalogue for the insurance: "all records as they stood when the export began, each one once". But the volunteers go on typing in new records while your export runs. In the first copy some records stood twice.

**Write `as_it_stood(client)`.** `client.page(offset)` makes one call. It leaves out the first `offset` records of the list as it is **at that moment**, and returns a dict:

- `"total"`: how many records the list has at that moment;
- `"rows"`: the next records, such as `{"no": "R-81", "title": "Brass lamp"}`. The server decides how many it sends; it is always the same number, but fewer where the list ends.

The list has the **newest record first**. A new record is always put at the very front. Nothing is removed or changed, and no two records have the same `no`. The `no` does not tell you which record is older.

New records can arrive only between two calls. The export begins with your first call: the records that are in the list then belong to the copy, all later ones do not. Return the `no` of each record of the copy, once, newest first.

The program around your function plays the server and the volunteers, and prints what you returned. You may make more calls than you need, but no more than 2000.
