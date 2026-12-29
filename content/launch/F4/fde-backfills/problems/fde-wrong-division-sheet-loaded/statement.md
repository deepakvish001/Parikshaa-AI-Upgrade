**Write `undo(log, bad)`**: from a log of all writes, work out how to take the bad batches out of a table, and only those.

An electricity board's clerk loaded the sheet of the wrong division. Since then the right sheets came in, and some meters were corrected by hand.

`bad` is a list of batch IDs. `log` has all writes in the order they happened, each a dict:

- `batch`: which load wrote, for example `"B-31"`, or `"hand"`;
- `meter` and `day`: which row of the readings table;
- `old`: the reading just before this write, or `None` if there was no such row;
- `new`: the reading after it, or `None` if this write removed the row.

A batch may write the same row more than once.

Afterwards the table must look **as if the bad batches had never run and all the others had**: a value that a good batch wrote last stays; otherwise the row goes back to what it was before the bad ones touched it.

**Return a dict of three lists**, in any order inside. Every row that a bad batch wrote to goes into one of them:

- `"put"`: `[meter, day, reading]` when the row must get another reading, or must come back;
- `"remove"`: `[meter, day]` when the row must go;
- `"leave"`: `[meter, day]` when it already is as it must be.
