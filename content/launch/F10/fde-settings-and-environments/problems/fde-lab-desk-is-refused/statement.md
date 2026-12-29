At the hospital in Pollachi only machines inside the building may open the page with patients' records, so its settings hold a list of allowed addresses. Mr. Selvam at the lab desk is refused although his machine is on it. The reason: his call does not come straight to your program. It passes one or two of the hospital's **proxies**, and your program sees the address of the last proxy only.

Each proxy adds the address it was called from **at the right end** of a header, separated by commas. But a caller can send a header of his own too, and then the proxies add to that. A colleague's quick repair took the leftmost address, and for two days anybody outside who wrote an inside address into the header could read the records.

**Write `check_caller(peer, header, proxies, allow)`.** `peer` is the address that called your program directly, `header` is the text of the header or `null`, `proxies` is the list of the hospital's own proxies, `allow` the allow list.

Find the client:

1. If `peer` is not one of `proxies`, the client is `peer`. The header is worth nothing then.
2. Otherwise split the header at the commas and go through its parts from the **right**. Spaces around a part do not count. A part that is one of `proxies`: go on to the left. The first other part is the client, if it is an address.
3. If that part is no address, or no part is left, or there is no header, the client is not known: `null`.

An **address** is four whole numbers from 0 to 255, in the digits `0` to `9`, without extra zeros in front, joined by `.`. Some servers write `::ffff:` before it, in the header and in `peer`; `::ffff:10.4.2.7` is the same address as `10.4.2.7`.

An entry of `allow` is an address, or an address with `/n`. An address is 32 bits, 8 for each number; `/n` means that the **first `n` bits** must be the same, and the other bits of the entry do not matter: `10.4.2.7/24` is good for every `10.4.2.x`.

Return `{"client": …, "ok": …}`: the client written without `::ffff:`, or `null`, and whether an entry allows it. An unknown client is never allowed.
