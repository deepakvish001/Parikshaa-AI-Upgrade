An order is a **slip**, one line with no spaces. **Find the amount the customer pays.**

- A slip is one or more **parts** joined by `+`.
- A part is an **item**, or `k*item`, which means `k` copies of that item.
- An item is a price (a whole number), or a **combo**: a whole slip written inside `( )`.
- If a combo has **3 or more** parts directly inside it, its cheapest part is free. The price of a part is taken after its `k`, and after all offers inside it. Only one part is free, even if several are equally cheap.
- A combo with 1 or 2 parts gets no offer. The slip as a whole is not a combo, so it gets no offer.

Write the function `billTotal(slip)` (in Python and C: `bill_total`).
