For each past ride, find the driver's feature value that the live model could really have seen at that minute.

**Write `known_then(driver, measured, delay, value, ask_driver, ask_time, alive, fallback)`.** The first four are arrays of length `n`, one record per place, in no particular order. A record says which driver it is about, the minute it was **measured** and its value. It is **usable** only from the minute `measured + delay` on. `ask_driver` and `ask_time` have length `m`: one ride each.

For a ride of driver `a` at minute `q`:

- Only records of driver `a` with `measured + delay ≤ q` count.
- Take the one with the **latest measured** minute. If several share it, take the one that became usable last; if still equal, the one later in the input.
- If `q - measured > alive`, it is too old. Then, and when no record counts, the value is `fallback`.

**Return two arrays of length `m`**: the values, and the ages `q - measured` of the records used, with `-1` where the fallback was used. Do not change the inputs.

With 15,000 records and 15,000 rides, comparing every ride with every record is too slow.
