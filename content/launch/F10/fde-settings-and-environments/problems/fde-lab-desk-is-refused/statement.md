Find the real address of a caller behind proxies, and decide whether it may open the page.

At a hospital only machines inside the building may see patients' records. Mr. Selvam's machine is on the list but is refused: his call passes the hospital's **proxies**, and your program sees only the last one. Each proxy adds the address it was called from **at the right end** of a header. But a caller can send a header of his own, so its left part can be a lie.

**Write `check_caller(peer, header, proxies, allow)`.** `peer` is the address that called your program directly. `header` is the header's text, addresses separated by commas, or `null`. `proxies` lists the hospital's own proxies, `allow` the allowed entries.

Find the client:

1. If `peer` is not one of `proxies`, the client is `peer`. Ignore the header.
2. Otherwise split the header at the commas and go through its parts from the **right**, without the spaces around them. Skip a part that is one of `proxies`. The first other part is the client, if it is an address.
3. If that part is no address, or no part is left, or there is no header, the client is `null`.

An **address** is four whole numbers from 0 to 255, in the digits `0` to `9`, without extra zeros in front, joined by `.`. In the header and in `peer`, `::ffff:`, in small letters only, may stand before it; `::ffff:10.4.2.7` is the same address as `10.4.2.7`.

An entry of `allow` is an address, or an address with `/n`. An address is 32 bits, 8 for each number. `/n` means that only the **first `n` bits** must be the same: `10.4.2.7/24` is good for every `10.4.2.x`.

**Return `{"client": …, "ok": …}`**: the client without `::ffff:`, or `null`, and whether an entry allows it. An unknown client is never allowed.
