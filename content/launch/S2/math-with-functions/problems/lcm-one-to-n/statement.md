For Diwali, Meera's housing society decorates every balcony with strings of lights. Each balcony has `n` strings, numbered 1 to `n`. **String `i` blinks once every `i` seconds**: string 1 blinks every second, string 2 every 2 seconds, string 3 every 3 seconds, and so on.

At second 0 all the strings blink together. Meera wants to take a photo the next time that happens.

**For each balcony, after how many seconds do all `n` strings blink together again?**

That is the smallest number that every one of 1, 2, ..., `n` divides. Write it with three functions:

- `gcdOf(a, b)` returns the greatest common divisor of `a` and `b`;
- `lcmOf(a, b)` returns the least common multiple of `a` and `b`, using `gcdOf`;
- `lcmOneTo(n)` returns the lcm of all numbers from 1 to `n`, using `lcmOf`.

With `n = 1` there is only one string, and it blinks again after 1 second. The answers get big fast: for `n = 40` it is `5342931457063200` seconds, so use a 64-bit integer.
