Salma's banana stall wrote down how many pieces it sold each day for `n` days in a row. She must order for the next 14 days.

Her days are not alike: some weekdays are always better than others, and over the months the stall slowly grows or shrinks. And some days are wild. On a festival or a wedding day she sold several times the usual number, and on a day of rain or a strike she sold nothing. No calendar of these days was kept, and one of them may well be in the last week. The next 14 days have no such day.

**Write `next_fortnight(sales)`.** `sales` is a float array of `n` daily sales, oldest first. Return 14 numbers: the sales you expect on days $n+1$ to $n+14$. They need not be whole numbers.

With your numbers $\hat y_1, \dots, \hat y_{14}$ and the true sales $y_1, \dots, y_{14}$, the error of a case is measured against what was sold:

$$E = \frac{\sum_{h=1}^{14} |\hat y_h - y_h|}{\sum_{h=1}^{14} y_h}$$

**The bar: the mean of $E$ over the cases of a file is at most `0.06`.** The true sales also wobble a little from day to day, so an error of 0 is out of reach. Any method is allowed, and your output need not match the one shown. Each case is another stall.

The program around your function reads the cases and prints your numbers.
