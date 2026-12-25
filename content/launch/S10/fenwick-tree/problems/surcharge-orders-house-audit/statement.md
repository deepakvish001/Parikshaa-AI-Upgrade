An electricity board serves `n` houses in one long lane. Over the year it issued `m` surcharge orders, one after another. Order number `t` says: every house from `l` to `r` must pay `x` rupees more.

Now `q` families ask for an audit. A question `i a b` means: **how many rupees did house `i` get from orders number `a` to `b`?** All orders are already issued before the first question.

Write the function `houseCharges(n, orders, asks)` (in Python and C: `house_charges`) that returns the answers in the order of the questions.
