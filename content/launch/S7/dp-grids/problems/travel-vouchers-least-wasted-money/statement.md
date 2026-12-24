Arjun travels across a map of `n` rows and `m` columns of stops, from the top-left stop to the bottom-right one, moving only **right** or **down**. Every stop on the way, including both ends, has a fee. At the end he pays the **whole bill at once** with vouchers of value `k`. Vouchers give no change, so if the bill is not a multiple of `k`, the extra value of the last voucher is **wasted**.

**Find the route that wastes the least money. Among such routes, take the one with the smallest bill.** Print the wasted money and the bill.

Write the function `bestRoute(fee, k)` (in Python and C: `best_route`) that returns the waste and the bill.
