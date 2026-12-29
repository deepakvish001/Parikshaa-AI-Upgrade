Since a month version 2 sorts every complaint of a food delivery in Bhubaneswar. In June it was right for 91 percent. In July, the month of rain, it is 84, although nobody changed a line. Sasmita, the owner, asks: "Is your sorter getting worse, or do people just write about other things now?" The two need different work, so you have to tell them apart.

**Write `why_it_fell(last, now, alarm)`.** `last` and `now` describe two months. Each maps a kind of complaint to its numbers:

`{"late": {"came": 1200, "checked": 50, "right": 47}}`

`came` is how many complaints of that kind there were. People checked only `checked` of them and found `right` of those sorted right. A kind that is not in a month did not occur in it.

- The **score of a month** is the part of all its complaints that is right, when each kind is right as often as its checked ones: every kind counts by `came`, not by `checked`.
- The **same-mix score** is the score that July's sorter would have with June's complaints: take `came` from `last`, and how often a kind is right from `now`. For a kind that is not in `now` nothing new is known; take it from `last`.

Return a dict with `last`, `now` and `same_mix`, these three scores in **hundredths of a percent**, rounded half up (84.375 percent is `8438`), with `new_kinds`, the kinds in `now` that are not in `last`, sorted, and with `verdict`:

1. `"sorter"` if the same-mix score lies **at least** `alarm` percentage points below the score of `last`, whatever the score of `now` is;
2. else `"mix"` if the score of `now` lies at least `alarm` points below that of `last`;
3. else `"steady"`.

The verdict uses the exact scores, not the rounded ones.
