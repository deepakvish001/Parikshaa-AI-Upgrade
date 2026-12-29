Every night a station's server sends one fare table to all its ticket machines, in one format for all of them. After the update the server wrote format 6. Two machines could not read it and sold tickets at last year's fares for a day: one had fallen back to its previous software by itself after a power cut, and one had just come out of the store room.

**Write `choose_format(server, machines, away_days)`.** `server` is the list of format numbers that the server can write. Each machine is a dict:

- `name`; `seen`, how many days ago it last spoke to the server;
- `reads`, the formats that its software can read;
- `fallback`, the formats that its **previous** software can read, to which it returns by itself when the new one does not start; or `null` if it has no previous software.

A machine **understands** a format if it is in `reads`, and also in `fallback` unless that is `null`. A machine **counts** if `seen` is at most `away_days`. The others are in the store or in repair.

Newer software does not always read every older format: some were dropped, and some numbers were skipped. Trust only the lists.

Return a dict:

- `write`: the highest format of `server` that **every counted** machine understands, or `None`;
- `held_back`: for each format of `server` higher than `write` (for all of them if `write` is `None`), highest first, a pair `[format, names]` with the counted machines that do not understand it;
- `before_return`: the names of the machines that do **not** count and do not understand `write`; they must be updated before anybody puts them back. It is empty if `write` is `None`.

Names are in alphabetical order.
