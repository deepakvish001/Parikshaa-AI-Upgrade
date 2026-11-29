Gupta Traders is a wholesale shop in the old market. Shopkeepers and builders buy in bulk there, so one bill can be very large. Each line of a bill is an item with a **name**, a **price** for one unit, and a **quantity** `qty`.

The cost of one line is `price · qty`. The total of the bill is the sum of all line costs.

You get the `n` lines of one bill. Each line is one record with three fields: name, price and qty.

**Print the total of the bill. Then print the name of the item whose line cost is the biggest.**

If two or more lines share the biggest line cost, print the one that comes **first** in the bill.

One line can cost up to `10^9 · 1000 = 10^12`, so use 64-bit numbers (`long long` in C++, `long` in Java) for line costs and the total.

Keep each line as a record: `struct Item` in C++, `static class Item` in Java. Then write two functions:

- `billTotal(bill)` takes the list of items and returns the total;
- `biggestLineIndex(bill)` takes the list of items and returns the **index** of the line with the biggest cost.

The starter code already reads the input and prints the two answers.
