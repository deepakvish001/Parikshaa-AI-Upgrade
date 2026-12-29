**Choose a gate at each of `n` stations so that gate prices plus all pass refunds are as small as possible, and print that sum.** Station `i` gets a **card gate** for `card[i]` rupees or a **QR gate** for `qr[i]` rupees.

There are `m` companies; company `j` has a list of stations its staff use. Once gates are fixed, it takes the cheapest of:

- **card pass**: free at card gates, `p` rupees per listed station with a QR gate;
- **QR pass**: free at QR gates, `q` rupees per listed station with a card gate;
- **double pass**: works everywhere, `r` rupees in all.

`p`, `q` and `r` differ from company to company. The metro refunds whatever the companies pay for passes.

Write `cheapestGates(n, card, qr, companies)` (in Python and C: `cheapest_gates`) that returns the smallest sum.
