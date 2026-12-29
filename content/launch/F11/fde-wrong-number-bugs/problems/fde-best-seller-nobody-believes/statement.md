Find and repair the bug in `best_sellers`, which lists the items of a bakery chain that sold most today.

**What the customer saw.** "Your message says plum cake is our best seller, with 98 pieces. We sold 1,240 pav, and pav is not even among the first three." Each quantity in the message is right. On small days the whole message is right.

**`best_sellers(rows, top)` should** work like this. Each row is a dict with `item` and `qty`.

- `qty` is text from the till: digits, perhaps a comma after the thousands (`"1,240"`), perhaps a space before or after. Returned pieces have a minus sign (`"-6"`). `pieces(text)` turns it into a whole number and is right.
- An item can be in several rows, one for each till. Add them.
- The item with the most pieces comes first. Equal items stand in the order of their names, as Python compares strings.
- A total can be below zero. Such an item still belongs in the order, at the end.

**Return** the first `top` items, or all when there are fewer, as a list of `[item, text]`. `text` is the total with a comma after the thousands; `shown(n)` makes it and is right.
