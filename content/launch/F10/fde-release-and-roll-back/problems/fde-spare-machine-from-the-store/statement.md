Choose the highest file format that a server can write and all its ticket machines can read.

A metro station's server sends its machines one fare table a night. After an update it wrote format 6. A machine that had fallen back to its previous software could not read it, nor could one fresh from the store room, and both sold at last year's fares.

**Write `choose_format(server, machines, away_days)`.** `server` lists the format numbers the server can write. Each machine has:

- `name`; `seen`, how many days ago it last spoke to the server;
- `reads`, the formats its software can read;
- `fallback`, the formats its **previous** software can read, to which it may return by itself; or `null` if there is none.

A machine **understands** a format that is in `reads`, and also in `fallback` unless that is `null`. A machine **counts** if `seen` is at most `away_days`; the others are in the store or in repair.

Newer software does not always read older formats, and some numbers were skipped. Trust only the lists.

**Return a dict**, names in alphabetical order:

- `write`: the highest format of `server` that **every counted** machine understands, or `None`;
- `held_back`: for each format of `server` higher than `write` (all of them if `write` is `None`), highest first, a pair `[format, names]` with the counted machines that do not understand it;
- `before_return`: the machines that do **not** count and do not understand `write`: they need an update before they come back. Empty if `write` is `None`.
