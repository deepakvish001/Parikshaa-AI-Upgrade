After every keystroke, report the longest part that is both the start and the end of the page.

The page starts empty. Each key is either a lowercase letter, which adds that letter to the end, or `<`, the backspace, which removes the last letter. Backspace on an empty page does nothing.

The reading is the length of the longest part that is **both the start and the end of the page, but not the whole page**. It is 0 if there is none.

**Return the reading after every key.**

Write the function `meterReadings(keys)` (in Python and C: `meter_readings`) that returns the readings in order.
