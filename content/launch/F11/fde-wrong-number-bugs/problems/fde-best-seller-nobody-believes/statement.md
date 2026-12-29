At closing time the owner of a bakery chain gets one message: the items that sold most today. The tills of all branches send their rows as text, and the program adds them up.

**What the customer saw.** "Your message says that plum cake is our best seller, with 98 pieces. We sold 1,240 pav today, and pav is not even among the first three. The head baker laughed at me." Each quantity in the message is right. On small days the whole message is right.

**`best_sellers(rows, top)` should** work like this. Each row is a dict with `item` and `qty`.

- `qty` is text as the till prints it: digits, perhaps with a comma after the thousands (`"1,240"`), perhaps with a space before or after it. A row of returned pieces has a minus sign (`"-6"`). `pieces(text)` turns it into a whole number and is right.
- An item can be in several rows, one for each till. Its rows are added.
- Put the item with the most pieces first. Items with the same number of pieces stand in the order of their names, from A to Z, as Python compares strings.
- More pieces can come back than were sold. Such an item has a total below zero and is still an item: it belongs at the end.
- Return the first `top` items, or all when there are fewer, as a list of `[item, text]`, where `text` is the total as the message shows it, with a comma after the thousands. `shown(n)` makes this text and is right.

The program runs. **Find what is wrong and repair `best_sellers`.**
