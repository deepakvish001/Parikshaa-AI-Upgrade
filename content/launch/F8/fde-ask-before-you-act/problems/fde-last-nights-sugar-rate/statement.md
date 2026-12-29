At 9 in the evening Harish said yes to 200 bags of sugar at ₹41.80 a kilo. His message reached the purchase agent only after midnight, and the agent ordered at once, at the rate of that moment: ₹43.10. Harish says: "I agreed to 41.80, and I agreed for that evening."

A yes is good for a time, counted from **the moment he pressed it**, and up to the rate that he saw.

**Write `buy(desk, tries)`.** You have a desk with a clock in seconds:

- `desk.now()` gives the time.
- `desk.rate()` asks the mill for its rate, in paise. This takes time.
- `desk.ask(rate)` shows the rate to Harish and waits for his message. This can take long. It returns `{"yes": True or False, "at": ..., "good_for": ...}`: he pressed at the time `at`, and a yes is good for `good_for` seconds from there. `at + good_for` is the last second at which it is good.
- `desk.place(rate)` sends the order.

Do this:

1. Ask the mill for its rate, then ask Harish with it.
2. After a no, return `"refused"`.
3. After a yes, ask the mill for the rate **once more**. Place the order at this new rate if it is not above the rate that Harish saw **and** his yes is still good now. Return `"placed"`.
4. Otherwise ask Harish again, with the rate you have just got, and go on from step 2.

Ask him at most `tries` times in all. When the last yes does not help either, return `"gave up"`. Ask the mill only where the steps say so, since each question takes time.
