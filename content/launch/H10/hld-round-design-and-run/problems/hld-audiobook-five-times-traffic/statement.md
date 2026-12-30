**An audiobook library will have five times its listeners and may cost twice its bill: return the new design.** Write `redesign(need)`. It returns `{"chunk_s": c, "edge_gb": e, "servers": s, "shards": d, "file_servers": f}`, or `None` when no design holds every need.

`need` is a dict. Today `listeners` people listen at the same time. `today` is the design that serves them, and `bill` is its cost by the formula under `cost`. **`today` itself is not judged**, only `bill` counts. After the growth, `L = 5 * listeners`.

- **Chunks.** The app fetches audio in chunks of `c` seconds. For each chunk it sends **one request**, which also saves the listener's place in the book: `L / c` requests a second.
- **Audio.** A second of audio is `kbps` kilobits. A listener stops after `sitting_s` seconds on average, and half a chunk is then thrown away. So `L * kbps / 1000 * (1 + c / (2 * sitting_s))` megabits are sent a second.
- **Edge.** An edge store near the listeners holds `e` GB of popular books. `hits` is a list of `[gb, percent]`, sizes rising. The edge sends the percent of the audio in the last row whose `gb` is at most `e`, the file servers the rest. The first row is `[0, 0]`.
- **Start.** The wait for the first chunk is `far_ms` from a file server and `near_ms` from the edge: take the mean, with the edge's percent as the weight of `near_ms` and the rest as that of `far_ms`. Add `1000 * c * kbps / line_kbps` ms for the listener's line.

Nothing is rounded. A design holds when all five are true:

- `servers`: requests a second at most 70% of `s * server_rps`;
- `shards`: requests a second at most 70% of `d * save_rps` (each saves one place in one shard);
- `files`: the file servers' megabits a second at most 80% of `f * file_mbps`;
- `start`: the wait at most `start_ms`;
- `cost`: `fixed + e * gb_price + s * server_price + d * shard_price + f * file_price` at most `2 * bill`.

Ranges: `chunk_s` 2 to 30, `edge_gb` 0 to 1000, `servers` and `file_servers` 1 to 500, `shards` 1 to 200, whole numbers. **Any design that holds is right.** You may call `simulate` and `report`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.server_rps`. `hits` has rows of two numbers, and `need.today` is a `Design`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ chunk_s, edge_gb, servers, shards, file_servers }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`, and the fields of a `Design` are camelCase: `chunk_s` is `chunkS`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
