Find out why a complaint sorter's score fell: does it make more mistakes, or did the mix of complaints change?

A food delivery's sorter was right for 91 percent in June. In rainy July it is 84, although nobody changed a line. Each cause needs different work.

**Write `why_it_fell(last, now, alarm)`.** `last` and `now` describe the two months, June and July. Each maps a kind of complaint to its numbers:

`{"late": {"came": 1200, "checked": 50, "right": 47}}`

`came` is how many complaints of that kind there were. People checked `checked` of them and found `right` of those sorted right. A kind that is not in a month did not occur in it.

- The **score of a month** is the share of all its complaints that is right, if each kind is right as often as its checked ones. Every kind counts by `came`, not by `checked`.
- The **same-mix score** is July's sorter on June's complaints: take `came` from `last`, and how often a kind is right from `now`. For a kind that is not in `now`, take that from `last` too.

**Return a dict** with:

- `last`, `now`, `same_mix`: these three scores in **hundredths of a percent**, rounded half up (84.375 percent is `8438`);
- `new_kinds`: the kinds in `now` that are not in `last`, sorted;
- `verdict`: the first of these that fits.

1. `"sorter"` if the same-mix score is **at least** `alarm` percentage points below the score of `last`, whatever the score of `now` is.
2. `"mix"` if the score of `now` is at least `alarm` points below the score of `last`.
3. `"steady"` otherwise.

Use the exact scores for the verdict, not the rounded ones.
