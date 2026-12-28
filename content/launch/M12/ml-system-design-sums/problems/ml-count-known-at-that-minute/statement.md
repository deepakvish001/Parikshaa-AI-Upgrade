A cab app keeps numbers about its drivers, such as "trips in the last hour". Each record says which driver it is about, the minute it was **measured** and its value. It does not reach the model at once: it is **usable** from the minute `measured + delay` on, and the delay is different for each record. So an older measurement may arrive after a newer one.

Now the team builds training rows from past rides. For a ride of driver `a` at minute `q` the row must hold exactly what the live model could have seen:

- Only records of driver `a` that were usable at `q` count: `measured + delay ≤ q`.
- Among them take the one with the **latest measured** minute. If several share it, take the one that became usable last; if that is also equal, the one that comes last in the input.
- If that record is older than `alive` minutes, that is `q - measured > alive`, it is not trusted. Then, and also when no record counts, the row gets the value `fallback`.

**Write `known_then(driver, measured, delay, value, ask_driver, ask_time, alive, fallback)`.** The first four are arrays of length `n`, one record at each place, in no particular order. `ask_driver` and `ask_time` have length `m`. Return two arrays of length `m`: the values, and the ages `q - measured` of the records used, with `-1` where the fallback was used. Do not change the inputs.

With 15,000 records and 15,000 rides, plain loops that compare every ride with every record are too slow.
