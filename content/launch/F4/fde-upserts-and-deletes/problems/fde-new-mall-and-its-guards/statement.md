**Write `load(db, save, delete)`**: save and delete as much of a batch as can be done without a single refusal, and return the ids you had to **hold back**.

A security agency's export has the rows of a new mall in the order of typing. The first one was a shift at a site that did not exist yet. The database refused it, and **one refusal throws the whole load away**.

Each row has `table` and an `id` that is unique across all tables. Some fields hold the `id` of a parent row, which must be in the database first:

- `client`: nothing;
- `site`: `client`;
- `worker`: `boss`, who is a worker too, or `null`;
- `shift`: `site`, and `worker` or `null`.

The given `parents(row)` lists those ids, without the `null`s.

`save` is a list of rows (new, or new versions of old ones), `delete` a list of ids. `db` offers:

- `db.has(id)`: is this row there?
- `db.save(row)`: puts the row in, in place of the old version. Refused if a parent is not there.
- `db.delete(id)`: refused if the row is not there, or some row still points to it.
- `db.children(id)`: the ids of all rows that point to `id` now.

Hold back:

1. A row of `save`, when a parent is not in the database and cannot come from this batch: it is not in `save`, is held itself, or the rows wait for each other in a ring. An old version stays as it is.
2. An id of `delete`, when some row still points to it after all other possible saves and deletes. An id that is not in the database is gone already: do nothing, and do not hold it.

**Return the list of the held ids**, in any order.
