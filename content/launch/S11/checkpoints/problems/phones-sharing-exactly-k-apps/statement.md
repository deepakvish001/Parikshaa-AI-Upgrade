A police lab has `n` confiscated phones. There are `m` apps that interest the lab, numbered `0` to `m - 1`. The app list of a phone is written as one number `x`: bit `j` of `x` is `1` exactly when app `j` is installed on that phone.

The officer treats two phones as **matching** when they have **exactly `k`** of these apps in common. Not fewer and not more.

**For every phone, count the other phones that match it.** Two different phones may have the same app list; they are still two phones and are counted separately. A phone is never counted for itself.

Write the function `sharedExactly(n, m, k, phones)` (in Python and C: `shared_exactly`) that returns the `n` counts in the order of the phones.
