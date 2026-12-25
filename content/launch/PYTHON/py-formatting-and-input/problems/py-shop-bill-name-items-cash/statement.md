A shop near the hostel writes each sale on one line: the **customer's name first**, then the price of every item bought, and the **cash paid last**. The number of items changes from line to line, and it can be **zero** (a customer who only pays off an old amount).

**Write the function `settle(text)`** that takes one such line and returns four values:

1. the name
2. the number of items
3. the cost of the costliest item, or `0` when there is no item
4. the change to give back: cash minus the total of the prices (negative when the customer still owes money)

The program around it reads the lines and prints the four values of each.
