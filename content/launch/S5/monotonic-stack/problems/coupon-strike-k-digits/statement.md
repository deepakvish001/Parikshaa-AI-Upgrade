You are given a string of digits `s` and a number `k`. **Strike out exactly `k` digits** so that the digits left, in their order, make the **smallest** number.

Leading zeros do not count (`0200` is `200`). If you strike every digit, or only zeros are left, the number is `0`. For example, from `52817` with `k = 2`, striking `5` and `8` leaves `217`.

**For every coupon, print that smallest number, without leading zeros.**

Write a function `smallestAfterStrike(s, k)` (in Python and C: `smallest_after_strike`) that returns it as a string. Use a **stack of kept digits**: striking one digit at a time with a scan from the start is too slow when `s` has `2 · 10^5` digits.
