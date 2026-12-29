Find the order of the prompt's parts that gives the lowest bill for a log of model calls.

A homework helper sends the same kinds of text with every question: marking rules, the chapter, a note about the pupil, the date. The vendor makes repeated text cheap, but only when it is repeated **from the first word on**, and almost nothing on the invoice is cached.

**Write `best_order(parts, calls, ttl, least, price, cached_price)`.** `parts` is a list of the names of the parts in today's order. One order is used for all calls. The question always goes last and is never cached. Each call is a dict:

- `at`: its time in seconds. Calls are in the order of time; of two with equal time the first in the list was earlier.
- `parts`: for each name `[version, tokens]`, such as `{"chapter": ["light, page 4", 3000]}`. The same name and version is the same text, with the same number of tokens.
- `question`: the tokens of the question.

The bill for a given order:

1. The **cached beginning** of a call is the longest run of whole parts from the front whose versions are all the same as in **one** earlier call, at most `ttl` seconds before.
2. If it has fewer than `least` tokens, nothing is cached for this call.
3. Cached tokens cost `cached_price`, all others and the question `price`, both in paise for a million tokens. Do not divide by a million.

**Return a dict:**

- `order`: the order with the lowest bill for the whole log. If several are equally cheap, compare the places which their parts have in today's order, one after the other, and take the smaller at the first difference;
- `bill`: that bill;
- `now`: the bill with today's order.
