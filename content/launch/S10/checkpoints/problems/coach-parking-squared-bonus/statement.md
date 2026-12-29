Find the expected value of `X · X`, where `X` is the number of coaches that get parked.

- There are `n` bays in a row. Bay `i` is empty with probability `a[i]` percent, independently; otherwise a car is in it.
- A coach needs `k` empty bays next to each other.
- Going from left to right, a coach is put into the first `k` neighbouring unused empty bays, again and again, until no more fit.
- If `X` coaches are parked, the bonus is `X · X` rupees.

**Find the expected bonus modulo `998244353`:** if the exact value is `P / Q`, print `P · Q⁻¹` modulo `998244353`.

Write the function `expectedBonus(n, k, a)` (in Python and C: `expected_bonus`).
