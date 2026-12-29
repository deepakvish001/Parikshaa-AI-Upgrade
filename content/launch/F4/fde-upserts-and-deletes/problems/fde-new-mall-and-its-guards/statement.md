A security agency won a new mall. In one evening its office typed in the client, two sites, forty guards with their supervisors, and all shifts. The export gives us these rows in the order of typing. The first row was a shift at a site that did not exist yet, our database refused it, and **one refusal throws the whole load away**.

There are four kinds of rows. Each has `table` and an `id` that no other row in any table has. Some fields hold the `id` of another row, which must be in the database first:

- `client`: nothing;
- `site`: `client`;
- `worker`: `boss`, the supervisor, who is a worker too, or `null`;
- `shift`: `site`, and `worker` or `null`.

The given `parents(row)` returns those ids as a list, without the `null`s. **Write `load(db, save, delete)`.** `save` is a list of rows (new ones, or new versions of rows that we have), `delete` is a list of ids. `db` offers:

- `db.has(id)`: is this row in the database?
- `db.save(row)`: puts the row in, in place of the old version. Refused if one of its parents is not there.
- `db.delete(id)`: refused if the row is not there, or if some row still points to it.
- `db.children(id)`: the ids of all rows that point to `id` now.

Do as much as can be done, without a single refusal, and return the list of the ids you had to **hold back**, in any order:

- a row of `save` is held when one of its parents is not in the database and cannot come from this batch either, because it is not in `save`, or is held itself, or because the rows wait for each other in a ring. The old version, if there is one, then stays as it is;
- an id of `delete` is held when, after all that can be saved and all else that can be deleted, some row still points to it. An id that is not in the database is gone already: do nothing, and do not hold it.
