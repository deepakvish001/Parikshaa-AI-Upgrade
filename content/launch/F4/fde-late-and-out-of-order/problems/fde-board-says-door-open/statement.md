An ice cream company has a board on the wall: for each refrigerated truck, is the door open and how cold is it inside. The guard ran out to a truck whose door was "open" on the board. It was shut, and had been for an hour.

The messages reach us by two mobile networks, so an older message can come **after** a newer one. The box in the truck numbers its messages, `n` = 1, 2, 3, … When the box restarts, `n` begins at 1 again, but then `boot`, its count of restarts, is one higher. So of two messages from one truck, the newer one has the higher `boot`; when `boot` is the same, the higher `n`.

**Write `board(messages)`.** `messages` is the list in the order in which they reached us. Each is a dict with `truck`, `boot`, `n`, `door` (`"open"` or `"shut"`) and `temp` (degrees, or `None` when the sensor gave nothing).

Return a dict with one entry for every truck:

- `door` and `temp` from its **newest** message, exactly as they stand there, `None` too;
- `late`: how many of its messages were **not newer** than what the board showed when they came. A message that comes a second time, with the same `boot` and `n`, is not newer.
