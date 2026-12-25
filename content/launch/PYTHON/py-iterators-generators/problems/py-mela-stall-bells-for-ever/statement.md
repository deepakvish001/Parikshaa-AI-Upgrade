A festival ground has two lanes of food stalls. Each stall has a bell: it rings first at minute `s`, and then again every `p` minutes, **for ever**.

**Write the generator `rings(bells)`.** `bells` is a list of pairs `(s, p)` of one lane. The generator yields pairs `(minute, how_many)`: every minute at which at least one bell of the lane rings, from the earliest, with the number of bells ringing then. It never ends.

The program around it is written for you. It makes one generator per lane, and each request takes only the next `k` values of one lane. A later request for that lane goes on from where it stopped.
