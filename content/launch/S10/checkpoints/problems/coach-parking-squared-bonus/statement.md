Behind the airport there is one row of `n` parking bays, numbered from left to right. When the evening shift starts, bay `i` is empty with probability `a[i]` percent, independently of the other bays. Otherwise a car stands in it.

Coaches then arrive. A coach needs `k` empty bays next to each other. The attendant goes from left to right and puts a coach into the first `k` neighbouring empty bays that are still unused, again and again, until no more coach fits.

If `X` coaches get parked, his bonus is `X · X` rupees.

**Find the expected value of the bonus.** Print it modulo `998244353`: if the exact value is the fraction `P / Q`, print `P · Q⁻¹` modulo `998244353`.

Write the function `expectedBonus(n, k, a)` (in Python and C: `expected_bonus`).
