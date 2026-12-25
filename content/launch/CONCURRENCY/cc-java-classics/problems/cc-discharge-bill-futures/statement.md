At a hospital discharge counter, `p` patients wait for their bills. Every answer comes late, as a `CompletableFuture`:

- `desk.record(id)` gives the patient's ward code.
- `desk.bill(id, ward)` gives the bill. It needs the ward code, so it can be asked only after the record has arrived.
- `desk.insurance(id)` gives the insurance cover. It needs nothing.

Any of them may fail with an exception whose message is a one-word reason.

**Write two methods.**

`static CompletableFuture<String> line(Desk desk, int id)` completes with:

- `no record: <reason>` if the record fails (then the bill is never asked);
- `bill failed: <reason>` if the bill fails;
- otherwise `pay x`, where `x` is bill minus cover, but not below `0`. A failed insurance counts as cover `0`.

It asks for the record and the insurance **at once**. A line completes only when the insurance has answered and the record-and-bill chain has ended. It never completes with an exception.

`static CompletableFuture<String> summary(List<CompletableFuture<String>> lines)` completes, after **all** the lines, with `paid a failed b total t`: the lines that start with `pay`, the other lines, and the sum of all `x`.

**Neither method may block** (`join` or `get` on an unfinished future): the answers arrive only after both methods have returned. The program around your methods is written for you.
