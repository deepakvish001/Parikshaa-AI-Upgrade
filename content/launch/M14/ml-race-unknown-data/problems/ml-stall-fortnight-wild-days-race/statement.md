**Forecast a banana stall's sales for the next 14 days** from its last `n` daily sales.

**Write `next_fortnight(sales)`.** `sales` is a float array of `n` daily sales, oldest first. Return 14 numbers, the expected sales on days $n+1$ to $n+14$; they need not be whole.

About the data: some weekdays are always better than others, and over months the stall slowly grows or shrinks. Some days are wild: on a festival or wedding day sales are several times normal, on a rain or strike day zero. No calendar of these days was kept, and one may be in the last week. The next 14 days have none.

With your $\hat y_h$ and true $y_h$:

$$E = \frac{\sum_{h=1}^{14} |\hat y_h - y_h|}{\sum_{h=1}^{14} y_h}$$

**The bar: the mean of $E$ over a file's cases is at most `0.06`.** True sales wobble a little, so 0 is out of reach. Any method is allowed; your output need not match. Each case is another stall.
