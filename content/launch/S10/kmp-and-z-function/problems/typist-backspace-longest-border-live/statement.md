A typist's machine has a small meter. The page starts empty. Each key is either a lowercase letter, which adds that letter to the end of the page, or `<`, the backspace key, which removes the last letter. Backspace on an empty page does nothing.

After every key the meter shows one number: the length of the longest part that is **both the start and the end of the page, but not the whole page**. It shows 0 if there is no such part.

**Give the reading after every key.**

Write the function `meterReadings(keys)` (in Python and C: `meter_readings`) that returns the readings in order.
