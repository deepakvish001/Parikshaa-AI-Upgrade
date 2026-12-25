A bank scans deposit slips. Each slip gives the amount as text. Some texts are good amounts and some are rubbish. The bank wants the good ones in paise, **exactly**, even when the amount has 25 digits.

**Write `toPaise(text)`.** It returns a `bigint` (the amount in paise), or `null` when the text is not a valid amount.

A text is valid when, after removing the spaces at both ends, it is:

- an optional `-`,
- then one or more digits,
- then, optionally, a point followed by **one or two** digits.

Nothing else is allowed. So `12`, `-0.5`, `007.40` are valid. `""`, `"   "`, `+5`, `.5`, `5.`, `1e3`, `0x1A`, `Infinity`, `12abc`, `1,000` and `1.234` are not.

`12.5` means 12 rupees 50 paise, so it gives `1250n`.

The program around your function prints each result (or `INVALID`) and then the total of the valid ones.
