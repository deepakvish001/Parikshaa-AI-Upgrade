A grain mandi in Indore records its trade in rupees each day. The manager gets an **alert** for every k days in a row whose total trade is **more than** `limit`. Count the alerts.

The first line has `n`, `k` and `limit` (1 ≤ k ≤ n ≤ 10^5, 1 ≤ limit ≤ 10^14). The second line has `n` numbers: the trade of days 1 to `n`, each from 1 to 10^9. Print 1 number: how many windows of `k` days in a row have a total more than `limit`. A total equal to `limit` is not an alert. If no window is an alert, print 0.

Watch 3 things: there are n - k + 1 windows, so do not miss the last one; a total can pass 2^31 - 1; and k can equal n.

For `n = 7`, `k = 3`, `limit = 1500` and trade `400 700 300 650 200 900 500`, the 5 window totals are 1400, 1650, 1150, 1750 and 1600. 3 of them are more than 1500, so print `3`. For `n = 4`, `k = 2`, `limit = 1000` and trade `500 500 600 300`, the totals are 1000, 1100 and 900, so print `1`.
