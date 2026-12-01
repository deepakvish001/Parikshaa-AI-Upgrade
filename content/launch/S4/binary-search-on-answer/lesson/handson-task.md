A village trust has a scholarship fund of B rupees. n students have asked for money, student i for a[i] rupees. The fund is too small to pay everybody in full, so the trust picks a **cap** x, a whole number of rupees: student i gets `min(a[i], x)`. **Print the largest cap x from 0 to the largest request such that the total paid is at most B.** If the fund can pay everybody in full, that is the largest request itself.

The input is n and B on the first line and the n requests on the second. 1 ≤ n ≤ 10^4, 1 ≤ a[i] ≤ 10^9 and 0 ≤ B ≤ 10^14. Print 1 number.

For the requests `500 120 300 450` and B = 1000, print `293`. With x = 293 the students get 293, 120, 293 and 293, a total of 999. With x = 294 the total is 1002, which is too much. For the requests `800 1200 900` and B = 5000 everybody can be paid in full, so print `1200`. With B = 0 the cap is `0`.

Do it with the lesson's method. The decision question is "does the cap x fit the fund?". It is monotone: a bigger cap never pays anyone less, so once x is too generous, every bigger x is too. Write `fits(x)` as 1 pass that adds `min(a[i], x)` in a `long long` and returns false as soon as the total passes B. Then run the last-true template on x in `[0, max a[i]]`: x = 0 pays nothing, so it always fits. The starter reads the input; replace the line that prints 0.
