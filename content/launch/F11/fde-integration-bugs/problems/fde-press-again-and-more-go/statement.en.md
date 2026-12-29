> **From: Devika, evening shift**
>
> At seven I press **Hand over to the courier**. On quiet days all goes well. Today twelve gifts were packed; the page said "7 handed over", and five boxes stood there. I pressed again: "5 handed over". Then all were gone!
>
> Before Rakhi there were 250. I pressed eight times, and I still do not know why it must be pressed at all more than once. Nobody saw an error.

**Find out why and repair it.** One press, `POST /evening`, should do the whole evening:

- Every order that is `packed` in the shop's system is offered to the courier, **each once**. If the courier takes it, the order is marked `sent`.
- The courier refuses some, because no van goes there. Such an order stays `packed`, and the evening goes on with the rest.
- The answer is `{"handed": 12, "left": []}`: how many went, and the numbers of the refused ones, in any order.
- If the courier's line breaks in the middle, the answer is `502` and `{"error": "…"}`. What was taken before that is marked, so the next press sends only the rest.
- No packed order: `200`, `handed` 0.

The shop's system belongs to another company and shows its list in pages of 5, at most 10, oldest first. It and the courier are played by `outside.js`, which tells their rules; `GET /courier/day` shows what the courier took and refused. The server listens on `process.env.PORT`; package: `express`.
