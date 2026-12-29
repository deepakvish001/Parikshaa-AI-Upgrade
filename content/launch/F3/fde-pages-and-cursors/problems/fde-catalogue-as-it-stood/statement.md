Copy a list as it stood when your export began, each record once, although new records come in while you read.

A museum needs this copy of its catalogue for the insurance. The volunteers go on typing, and in the first copy some records stood twice.

**Write `as_it_stood(client)`.** `client.page(offset)` makes one call. It leaves out the first `offset` records of the list as it is **at that moment**, and returns a dict:

- `"total"`: how many records the list has at that moment;
- `"rows"`: the next records, such as `{"no": "R-81", "title": "Brass lamp"}`. The server decides how many it sends: always the same number, but fewer where the list ends.

What you can count on:

- The list has the **newest record first**. A new record is always put at the very front.
- Nothing is removed or changed, and no two records have the same `no`. The `no` does not tell you which record is older.
- New records arrive only between two calls.

The export begins with your first call: the records in the list then belong to the copy, all later ones do not. You may make at most 2000 calls.

**Return the `no` of each record of the copy, once, newest first.**
