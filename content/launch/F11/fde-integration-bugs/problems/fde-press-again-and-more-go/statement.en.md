**Find out why one press does not hand over all packed orders to the courier, and repair the server.**

Devika presses **Hand over to the courier** every evening. Today twelve gifts were packed. The page said "7 handed over", then at the second press "5 handed over". On quiet days one press is enough; before Rakhi it took eight. Nobody saw an error.

**One press, `POST /evening`, should do the whole evening**

1. Every order that is `packed` in the shop's system is offered to the courier, **each once**. If the courier takes it, the order is marked `sent`.
2. The courier refuses some, because no van goes there. Such an order stays `packed`, and the evening goes on with the rest.
3. The answer is `{"handed": 12, "left": []}`: how many went, and the numbers of the refused ones, in any order.
4. If the courier's line breaks in the middle, the answer is `502` and `{"error": "…"}`. What was taken before that is marked, so the next press sends only the rest.
5. No packed order: `200`, `handed` 0.

The shop's system belongs to another company. It shows its list in pages of 5, at most 10, oldest first. `outside.js` plays it and the courier, and tells their rules; `GET /courier/day` shows what the courier took and refused. The server listens on `process.env.PORT`; package: `express`.
