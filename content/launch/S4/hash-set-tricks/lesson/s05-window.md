Some questions limit the distance: **a repeat within the last k hours**. Keep a set, or a map of counts, with only the last k values. At each step i: first ask, then add `a[i]`, then remove `a[i - k]`, which is now too far back. Asking first means the window holds exactly the k values before i.

**Use counts, not a plain set.** 2 equal readings can both be in the window. When the older one leaves, a plain set would erase the value, but the newer copy is still inside. So keep value → count, subtract 1 when a value leaves, and erase it at 0.

**Buckets for "close", not "equal".** Now the question is: are there 2 readings at most k apart whose values differ by at most t? Give each value x a bucket number `b = floor(x / w)` with width `w = t + 1`.

- 2 values in 1 bucket differ by at most t, so they match.
- 2 values that differ by at most t are in 1 bucket or in next-door buckets.

So check only 3 buckets: b - 1, b and b + 1. In the 2 next-door buckets, compare the real difference. Each bucket holds at most 1 window value: a second one in the same bucket would already be a match, and the search stops there. Remove the value that leaves the window as before. The whole pass is O(n).

**Floor, not plain division.** In C++ and Java, `-4 / 3` is -1, because division rounds toward 0. The floor is -2. With plain division, every value from -2 to 2 lands in bucket 0 when w = 3, and -2 and 2 differ by 4. Use `Math.floorDiv` in Java and a small helper in C++.

**Worked example 3.** A cold store in Nashik logs its temperature every hour, in tenths of a degree: `-12 -5 3 -12 8 -5 -4 9 3 8 -11`.

Part A, with k = 4: hour 3 repeats -12 from hour 0, and hour 5 repeats -5 from hour 1. The 3 at hour 8 and the 8 at hour 9 repeat too, but from 6 and 5 hours back, outside the window. So the count is 2.

Part B tries 3 rules. With k = 1 and t = 0 the answer is NO. With k = 2 and t = 1 it finds hours 5 and 6: -5 and -4 sit in the next-door buckets -3 and -2. With k = 3 and t = 0 it finds hours 0 and 3, in 1 bucket. A brute force agrees every time.

> **Note:** The brute force compares each value with the k before it: O(n·k), up to 4·10^10 steps when n = k = 2·10^5. Window + buckets is O(n).
