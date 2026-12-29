Each day one buyer offers a price for one sack; decide whether to sell. Find the best expected total and the first day's selling threshold.

**Write `sell_or_wait(offers, sacks, days, fee, scrap)`.** `offers` is a 1-D array of whole numbers in any order. Each day's price is drawn from it, every place equally likely, independently.

The farmer hears the price and sells one sack or refuses; the buyer does not return. With no sack left, nothing more happens. After each day's decision, the last day too, every stored sack costs `fee` for the night. After the last night, leftover sacks go to a mill for `scrap` each.

**Return two numbers:**

1. the largest expected total (sales and mill money minus all night fees) with best decisions every day;
2. the **line** of day 1: the price at which selling one sack on day 1 and refusing give the same expected total, deciding well afterwards.

The line need not be a listed price, and both numbers can be negative. Do not change the inputs.
