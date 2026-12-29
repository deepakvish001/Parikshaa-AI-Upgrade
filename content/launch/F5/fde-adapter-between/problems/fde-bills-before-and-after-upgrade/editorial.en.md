## The idea

Two versions at the same time are not an accident that ends next week; at a customer with many branches they are the normal state. So the difference must live in **one place**. At the edge each version has a small reader of its own. Behind it there is one shape, and neither the sorting nor the page knows that two versions exist.

## Step by step

**1. Ask the answer, not a list.** A table such as `{"RTM-1": 1, "BPL-1": 2}` is right until the next Tuesday night. The answer itself carries what we need, and it is never out of date:

```js
if (Array.isArray(answer)) return answer.map((bill) => fromOld(cinema, bill));
if (answer.v === 2) return answer.bills.map((bill) => fromTwo(cinema, bill));
return null;
```

**2. The third way out.** With `else` instead of the second `if`, version 3 would be read as version 2. If only `paise` had become `rupees`, the owner would see sums of nothing. Unknown is a state of its own, and it says which cinema.

**3. Time first, then sorting.** `28/12/2026 19:40` has no time zone, so the reader must add `+05:30`; the server's own clock runs in UTC. JavaScript also reads `05/12/2026` as the 12th of May, so take the text apart yourself. When both versions give `toISOString()`, comparing texts is comparing moments, and one list of all cinemas can be sorted.

**4. The small habits of old formats.** One piece without `*1`, numbers with zeros in front, rupees as text. Such things stand in no manual. You find them by reading a day of real bills.

## Common mistakes

- `if (version === 2)` in five places of the program, one of which is forgotten.
- One unreadable cinema that makes the page of all cinemas fail.

## The whole solution

[[code-tabs]]
