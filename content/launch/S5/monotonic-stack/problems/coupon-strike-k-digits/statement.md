At the Holi fair, the Gupta Mithai Bhandar gives every customer a coupon with a long code of digits `s`. The shopkeeper says: "Strike out exactly `k` digits with your pen. The digits that are left, read from left to right, make a number. The **smaller** that number, the bigger your discount."

You may strike any `k` digits, but you may not move the other digits: they stay in their order. If the digits left start with zeros, the zeros do not count (`0200` is the number `200`). If you strike every digit, or only zeros are left, the number is `0`.

For example, from `52817` with `k = 2`, striking `5` and `8` leaves `217`, and no other choice gives a smaller number.

**For every coupon, print the smallest number you can get, without leading zeros.**

Write a function `smallestAfterStrike(s, k)` (in Python and C: `smallest_after_strike`) that returns it as a string. Use a **stack of kept digits**: striking one digit at a time, with a scan from the start each time, is too slow when `s` has `2 · 10^5` digits.
