Place an order only while the buyer's yes is still good and the rate is not above the one he saw.

Harish said yes in the evening. His message reached the purchase agent after midnight, and it ordered at a higher rate.

**Write `buy(desk, tries)`.** The desk has a clock in seconds:

- `desk.now()` gives the time.
- `desk.rate()` asks the mill for its rate, in paise. This takes time.
- `desk.ask(rate)` shows the rate to Harish and waits for his message, which can take long. It returns `{"yes": True or False, "at": ..., "good_for": ...}`. He pressed at the time `at`. A yes is good for `good_for` seconds from there; `at + good_for` is the last second at which it is good.
- `desk.place(rate)` sends the order.

Do this:

1. Ask the mill for its rate, then ask Harish with it.
2. After a no, **return `"refused"`**.
3. After a yes, ask the mill for the rate **once more**. If this new rate is not above the rate that Harish saw **and** his yes is still good now, place the order at the new rate and **return `"placed"`**.
4. Otherwise ask Harish again, with the rate you have just got, and go on from step 2.

Ask him at most `tries` times in all. When the last yes does not help either, **return `"gave up"`**. Ask the mill only where the steps say so.
