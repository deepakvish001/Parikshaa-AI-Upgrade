The mess has a few serving counters. Each of `n` orders names a counter and lists the dishes served in it. An order may list **no dishes** (the student only booked a seat).

**Write `static List<String> counterReport(List<Order> orders)`**, where `Order` is `record Order(String counter, List<String> dishes)`. Return one line for every counter that has at least one order, in alphabetical order of counter:

`counter orders plates menu`

`orders` is the number of orders at that counter, `plates` is the number of dishes served there (repeats count), and `menu` is the **different** dishes served there, sorted alphabetically and joined by commas. If the counter served no dish, `menu` is `-`.
