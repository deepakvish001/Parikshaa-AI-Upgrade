A farmer has `sacks` sacks of turmeric in a rented store and `days` days to sell them. Every day exactly one buyer comes and names a price for **one** sack. The price is drawn from the list `offers`: every place in the list is equally likely, so a price written twice comes twice as often. The draws of different days do not depend on each other.

The farmer hears the price and decides at once: sell one sack at that price, or refuse. The buyer does not come back. When no sack is left, nothing more happens.

After each day's decision, the last day too, every sack still in the store costs `fee` rupees for the night. After the last night the sacks that are left go to a mill for `scrap` rupees each.

**Write `sell_or_wait(offers, sacks, days, fee, scrap)`.** `offers` is a 1-D array of whole numbers in any order. Return two numbers:

1. the largest expected total (sales and mill money, minus all night fees) that a farmer can reach by deciding well every day;
2. the **line** of the first day: the price at which selling a sack on day 1 and refusing on day 1 leave him with the same expected total, when he decides well afterwards.

The line need not be a price of the list, and both numbers can be negative. Do not change the inputs. The program around your function reads the cases and prints the results.
