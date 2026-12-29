Make a generator of the minutes at which any stall bell of a lane rings. Each bell rings first at minute `s`, and then again every `p` minutes, **for ever**.

**Write the generator `rings(bells)`.** `bells` is a list of pairs `(s, p)` of one lane. It yields pairs `(minute, how_many)`: every minute at which at least one bell of the lane rings, from the earliest, with the number of bells ringing then. It never ends.

The program around it makes one generator for each of two lanes, and each request takes only the next `k` values of one lane. A later request for that lane goes on from where it stopped.
