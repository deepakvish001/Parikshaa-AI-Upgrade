There are `n` shops in a market lane, numbered `1` to `n`. All week they paid bills for each other. The ledger has `m` records. A record `a b x` means that shop `a` paid `x` rupees for shop `b`, so `b` owes `a` that money.

On Sunday they settle everything. In one **payment**, any shop gives any amount of money to any other shop, even if the ledger has no record between them. After all payments, every shop must be exactly even: it has got back what it paid for others, and paid what it owes.

**Find the fewest payments that settle the whole lane.** If every shop is already even, the answer is `0`.

Write the function `fewestPayments(n, records)` (in Python and C: `fewest_payments`).
