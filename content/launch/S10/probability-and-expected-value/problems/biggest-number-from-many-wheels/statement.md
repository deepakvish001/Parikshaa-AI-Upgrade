Find the expected value of the largest number shown when all `n` wheels are spun.

Wheel `i` has `m_i` equal sectors, and each sector shows a number. The same number may appear on several sectors of one wheel.

All wheels are spun once, independently, and each sector of a wheel is equally likely. The prize is the **largest** of the `n` numbers shown.

**Return the expected prize modulo `998244353`.** The answer is a fraction `P/Q`; print `P · Q^(-1) mod 998244353`.

Write the function `biggestPrize(wheels)` (in Python and C: `biggest_prize`).
