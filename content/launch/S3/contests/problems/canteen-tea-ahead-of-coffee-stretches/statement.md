**Count the tea stretches.**

The string `sales` holds the day's orders in order: `T` for tea, `C` for coffee and `S` for a samosa.

A **stretch** is one or more orders that come one after another. It is a **tea stretch** if the number of teas in it is **at least `k` more** than the number of coffees. Samosas do not count for either side.

Two stretches are different if they start or end at different orders, even if they read the same.

Write the function `teaStretches(sales, k)` (in Python and C: `tea_stretches`) that returns the count.
