Each guest at a wedding was in the hall from minute `a` until minute `b`. Count the pairs of guests who met, and find the guest who met the most people.

A guest is there during minute `a` and has left the moment minute `b` starts. Two guests **meet** if they are in the hall at the same moment: `[a, b)` and `[c, d)` meet exactly when `a < d` and `c < b`. If one leaves at minute `50` and the other arrives at minute `50`, that is **not** a meeting.

Guests are numbered from `1` in the order of the register.

**Print the number of pairs who met. Then print the guest who met the most other guests, and how many they met.** On a tie, print the smallest guest number.

Write the function `meetings(stays)` that returns these three numbers. With `8 · 10^4` guests the number of pairs can pass `2^31`, so use 64-bit integers. Checking every pair of guests is too slow.
