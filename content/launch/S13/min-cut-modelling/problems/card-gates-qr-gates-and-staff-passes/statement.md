A new metro line has `n` stations. Every station gets one kind of entry gate: a **card gate** for `card[i]` rupees or a **QR gate** for `qr[i]` rupees.

`m` companies send their staff by metro. Company `j` has a list of stations that its staff use. When the gates are fixed, the company chooses one of three passes, whichever is cheapest for it:

- the **card pass**: free at card gates, but the company pays `p` rupees for every station on its list that has a QR gate;
- the **QR pass**: free at QR gates, but the company pays `q` rupees for every station on its list that has a card gate;
- the **double pass**: it works everywhere and costs `r` rupees in all.

The numbers `p`, `q` and `r` are different from company to company. The metro has promised to refund whatever the companies pay for passes.

**Choose the gates so that the price of all gates plus all refunds is as small as possible, and print that sum.**

Write the function `cheapestGates(n, card, qr, companies)` (in Python and C: `cheapest_gates`) that returns the smallest sum.
