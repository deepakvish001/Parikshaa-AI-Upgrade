Pooja didi's wedding in Jaipur goes on for a week, and the family hall is never empty. Every guest signs the register with two numbers `a` and `b`: the guest is in the hall from minute `a` until minute `b`. They are there during minute `a`, and they have left at the moment minute `b` starts. Minutes are counted from the first ceremony.

Two guests **meet** if they are in the hall at the same moment. So guests `[a, b)` and `[c, d)` meet exactly when `a < d` and `c < b`. If one guest leaves at minute `50` and the other arrives at minute `50`, they just miss each other: that is **not** a meeting.

The photographer wants to print a group photo for every pair of guests who met, and to give a special frame to the guest who met the most people.

**Print the number of pairs of guests who met. Then print the guest who met the most other guests, and how many they met.** Guests are numbered from `1` in the order of the register. If several guests met the same largest number, print the smallest guest number.

Write the function `meetings(stays)` that returns these three numbers. With `8 · 10^4` guests the number of pairs can pass `2^31`, so use 64-bit integers for it. Checking every pair of guests is too slow.
