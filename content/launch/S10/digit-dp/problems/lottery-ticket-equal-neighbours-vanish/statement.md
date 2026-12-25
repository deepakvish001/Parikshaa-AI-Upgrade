A lottery plays a game on every ticket number. As long as the number has **two equal digits next to each other**, those two digits are erased and the two sides join. For example `233211` goes `233211 → 2211 → 11 → (nothing)`.

A ticket **vanishes** if all its digits can be erased this way. Ticket numbers have no leading zeros.

**Count the vanishing tickets from `lo` to `hi`**, modulo `1000000007`.

The numbers can be very long, so they are given as strings. Write the function `countVanishing(lo, hi)` (in Python and C: `count_vanishing`) that returns the count.
