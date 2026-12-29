With every question the homework helper sends the same kinds of text: the marking rules, the chapter, a note about the pupil, today's date, and last the question. The vendor promises that repeated text costs a tenth. "Then why," asks the tuition company's engineer, "is almost nothing on our invoice cached?" Text is only cheap when it is repeated **from the first word on**. So the order of the parts decides the price, and you have a log to find the best one.

**Write `best_order(parts, calls, ttl, least, price, cached_price)`.** `parts` is a list of the names of the parts in today's order. One order is used for all calls. The question always goes last and is never cached. Each call is a dict:

- `at`: its time in seconds. Calls are in the order of time; of two with equal time the first in the list was earlier.
- `parts`: for each name `[version, tokens]`, such as `{"chapter": ["light, page 4", 3000]}`. The same name with the same version is the same text and has the same number of tokens.
- `question`: the tokens of the question.

What the vendor does with a call, for a given order:

- The **cached beginning** is the longest run of parts from the front whose versions are all the same as in **one** earlier call that was at most `ttl` seconds before. Only whole parts count.
- If that beginning has fewer than `least` tokens, nothing is cached for this call.
- Cached tokens cost `cached_price`, all others and the question `price`, both in paise for a million tokens. Do not divide by a million.

Return a dict: `order`, the order of parts with the lowest bill for the whole log; `bill`, that bill; and `now`, the bill with today's order. If several orders are equally cheap, take the one that changes least from the front: compare the places which the parts have in today's order, one after the other, and take the smaller at the first difference.
