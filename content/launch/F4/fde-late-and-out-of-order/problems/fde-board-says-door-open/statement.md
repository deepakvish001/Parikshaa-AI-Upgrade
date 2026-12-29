Find each truck's newest door state and temperature from messages that can arrive out of order.

An ice cream company watches its refrigerated trucks on a board. It showed a door as "open" that had been shut for an hour, because an older message came **after** a newer one.

The box in a truck numbers its messages, `n` = 1, 2, 3, … After a restart `n` begins at 1 again, and `boot`, the count of restarts, is one higher. The newer of two messages has the higher `boot`; with the same `boot`, the higher `n`.

**Write `board(messages)`.** `messages` is in the order in which they reached us. Each is a dict with `truck`, `boot`, `n`, `door` (`"open"` or `"shut"`) and `temp` (degrees, or `None` when the sensor gave nothing).

**Return a dict** with one entry for every truck:

- `door` and `temp` from its **newest** message, exactly as they stand there, `None` too;
- `late`: how many of its messages were **not newer** than what the board showed when they came. A repeat with the same `boot` and `n` is not newer.
