**Write two non-blocking methods** for the bills of `p` patients. Every answer comes late, as a `CompletableFuture`:

- `desk.record(id)` gives the ward code.
- `desk.bill(id, ward)` gives the bill; ask it only after the record has arrived.
- `desk.insurance(id)` gives the cover.

Any of them may fail with an exception whose message is a one-word reason.

`static CompletableFuture<String> line(Desk desk, int id)` asks for the record and the insurance **at once**, and completes with:

- `no record: <reason>` if the record fails (the bill is never asked);
- `bill failed: <reason>` if the bill fails;
- else `pay x`: bill minus cover, not below `0`. A failed insurance is cover `0`.

A line completes only when the insurance has answered and the record-and-bill chain has ended, never with an exception.

`static CompletableFuture<String> summary(List<CompletableFuture<String>> lines)` completes, after **all** lines, with `paid a failed b total t`: lines starting with `pay`, other lines, and the sum of all `x`.

**Neither method may block** (`join` or `get` on an unfinished future): answers arrive only after both methods have returned.
