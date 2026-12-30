**Write a class `Ledger` that moves money between the accounts of a market's wallet, keeps every entry, and never makes or loses a paisa.**

The program makes one `Ledger(limit, rate)`. Amounts are whole paise; `rate` is the fee per 1000. Every account starts at 0. Money comes in from `bank`, which may go below 0; `market` collects the fees. Days of requests never go back.

**`pay(key, day, giver, taker, amount)`** takes `amount` from the giver. `market` gets the fee, `amount * rate // 1000`, and the taker gets the rest. If the giver is `bank`, there is no fee, and `"short"` and `"limit"` are not checked. Otherwise refuse, in this order:

- `"short"`: the giver has less than `amount`.
- `"limit"`: the giver's payments done on this day, with this one, would pass `limit`. Refunds do not change this sum.

**`refund(key, day, paid, amount)`** gives `amount`, a part or all of payment `paid`, back to its giver. Let `r` be that payment's refunds, with this one. Of that payment's `fee`, `market` must then have returned `fee * r // total` in all; `total` is the payment's amount. `market` gives what is missing to that sum, and the taker gives the rest of `amount`. Refuse in this order:

- `"unknown"`: `paid` is not the key of a done payment (a refund's key does not count).
- `"over"`: `r` would pass `total`.
- `"short"`: the taker has less than their part.

**Keys come before all other checks.** `pay` and `refund` share one set of keys. A request that is done uses up its key. If the key comes again with the same method and values (the day may differ), return `"done"` and move nothing; otherwise return `"clash"`. A refused request writes nothing, and its key stays free.

Do every other request and return `"done"`.

**`balance(name)`** returns the balance now.

**`page(name, day)`** takes any day, also a past one. It returns `(start, lines)`: the balance just before that day, and a list of `(key, change)`, one for each payment or refund of that day that changed this account, in order. `key` is the request's own. Changes of 0 are not listed.

**In Java, C++ and JavaScript.**

- Java and C++: amounts and balances are `long` (`long long`). `page` returns a `Page` with `start` and `lines`: a list of `Line`, each with a `key` and a `change`.
- JavaScript: `page` returns `{ start, lines }`, and each line is `{ key, change }`. For `//` use `Math.floor`.
- `a // b` is division rounded down: `a / b` for whole numbers from 0 up in Java and C++, `Math.floor(a / b)` in JavaScript.
