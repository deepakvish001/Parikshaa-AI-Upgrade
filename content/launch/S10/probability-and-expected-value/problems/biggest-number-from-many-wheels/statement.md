At the village fair there are `n` lottery wheels. Wheel `i` has `m_i` equal sectors, and each sector shows a number. The same number may appear on several sectors of one wheel.

All wheels are spun once, independently. Each sector of a wheel is equally likely to stop at the pointer. The prize, in rupees, is the **largest** of the `n` numbers shown.

**Find the expected prize**, modulo `998244353`. The answer is a fraction `P/Q`; print `P · Q^(-1) mod 998244353`.

Write the function `biggestPrize(wheels)` (in Python and C: `biggest_prize`) that returns this value.
