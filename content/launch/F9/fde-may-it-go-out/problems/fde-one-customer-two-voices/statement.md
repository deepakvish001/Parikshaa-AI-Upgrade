**Mend `which_sorter(message, plan)`** so that it chooses the old or the new complaint sorter for each message by the four rules below. The program you get runs, but does not keep to all of them.

A food delivery gives version 2 to a small share of its customers. The desk reports three faults:

- Mrs Irani wrote twice about one dinner and got two different versions.
- When the share grew, some people who already had version 2 were back on the old one.
- Paresh from the own team should always see version 2, but sees the old one on his phone.

A message is `{"id": "M-809", "customer": "C-1358", "share": 1000}`. `share` is the share in force at that moment, in **hundredths of a percent**: 1000 is 10 percent, 10000 is everybody.

`plan` holds `release` (a text), `always_new` and `always_old` (lists of customer IDs).

1. The same ID can be written `C-1358`, `c-1358` or ` C-1358 `, in messages and in both lists. Compare and use it without outer spaces and in **capital letters**.
2. A message without a customer (`null`) goes to `"old"`.
3. A customer in `always_old` gets `"old"`, even if `always_new` holds the ID too. Else a customer in `always_new` gets `"new"`.
4. Everyone else has a fixed number from 0 to 9999. Take the SHA-256 of the text `release:ID` (for example `sorter-2:C-1358`), read its first 8 hex digits as a whole number, and take it modulo 10000. The answer is `"new"` when that number is **less than** `share`, else `"old"`.

**Return `"new"` or `"old"`.**
