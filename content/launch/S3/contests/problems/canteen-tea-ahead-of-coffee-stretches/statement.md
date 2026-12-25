The canteen notes every order of the day in one string `sales`, in the order they happened: `T` for tea, `C` for coffee and `S` for a samosa.

The manager looks at **stretches** of the day: one or more orders that come one after another. A stretch is a **tea stretch** if the number of teas in it is **at least `k` more** than the number of coffees. Samosas do not count for either side.

**Count the tea stretches.** Two stretches are different if they start or end at different orders, even if they read the same.

Write the function `teaStretches(sales, k)` (in Python and C: `tea_stretches`) that returns the count.
