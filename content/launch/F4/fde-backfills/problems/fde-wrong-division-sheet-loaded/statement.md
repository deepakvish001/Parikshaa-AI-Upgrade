On Monday a clerk of the electricity board loaded the sheet of the wrong division. On Tuesday the right sheets came in as well, and some meters were corrected by hand. On Wednesday somebody notices and asks: "Can you take out Monday's load, and only that?"

Every load has a batch ID, and the program has kept a log of all writes, in the order they happened. An entry is a dict:

- `batch`: which load wrote, for example `"B-31"`, or `"hand"`;
- `meter` and `day`: which row of the readings table;
- `old`: the reading just before this write, or `None` if there was no such row;
- `new`: the reading after it, or `None` if this write removed the row.

A batch may write the same row more than once.

**Write `undo(log, bad)`.** `bad` is a list of batch IDs to take out together. Afterwards the table must look **as if the bad batches had never run and all the others had**: a value that a good batch wrote last stays; otherwise the row goes back to what it was before the bad ones touched it.

Look at every row that a bad batch wrote to, and put it into one of three lists of the dict you return:

- `"put"`: `[meter, day, reading]` when the row must get another reading, or must come back;
- `"remove"`: `[meter, day]` when the row must go;
- `"leave"`: `[meter, day]` when it already is as it must be.

The order inside the lists does not matter; the program sorts them.
