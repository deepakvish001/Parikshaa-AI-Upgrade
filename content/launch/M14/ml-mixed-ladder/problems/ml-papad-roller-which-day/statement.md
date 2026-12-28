Every day a small papad workshop weighs one papad and notes how many milligrams it is above or below the label. The owner suspects that on some day the roller slipped to a **new setting**, and stayed there.

There are two ways to tell the story of the `n` numbers:

- **Nothing changed.** One mean fits all days. The cost is the sum of the squared gaps to that mean.
- **It changed on day $k$.** Days 1 to $k - 1$ have their own mean, and days $k$ to $n$ have theirs. The cost is the sum of the squared gaps, each to the mean of its own part, **plus `price`**. Both parts must hold at least `least` days.

A second mean always fits a little better, even in pure noise. The price is there so that a change must earn its place.

**Write `roller_change(x, least, price)`.** `x` is a 1-D float array. Return `day, before, after`:

- If the cheapest change costs **less** than "nothing changed", return its day $k$ (days are counted from 1) and the two means.
- If not, or if no day leaves enough days on both sides, return day `0` and the mean of all days twice.

Two costs that differ by at most `0.000001` count as equal. Among equal changes take the **earliest** day, and if a change only equals "nothing changed", then nothing changed. Do not change the inputs.
