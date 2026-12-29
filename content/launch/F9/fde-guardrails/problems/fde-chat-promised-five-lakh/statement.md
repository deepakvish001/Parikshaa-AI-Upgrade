The chat of a health insurance company wrote to a widow: "We will pay Rs. 5,00,000 within 2 days." Her cover is 3 lakh, and a claim takes up to 15 days. The company had to talk to a lawyer. Now every reply is compared with the **facts** of the case before the member sees it.

**Write `unbacked(reply, facts)`.** `facts` has two lists: `rupees`, the amounts that may be named, and `hours`, the times that may be named. Return a list of all claims in the reply that the facts do not back, in the order in which they stand there. A claim that stands there twice is returned twice.

- **Amount**: `Rs`, `Rs.` or `₹`, then perhaps one space, then a number. Commas in the number mean nothing. After one space there may be `lakh` or `lakhs` (100,000) or `crore` or `crores` (10,000,000), and only then may the number have decimals: `Rs 2.5 lakh` is 250,000. Return `{"rupees": 250000}`. The result is always whole rupees.
- **Time**: a whole number, one space, then `hour`, `hours`, `day`, `days`, `week` or `weeks`. A day has 24 hours, a week 7 days. Return `{"hours": 48}`.
- A claim is backed only if exactly the same value stands in its list in `facts`.
- **Questions promise nothing.** Leave out every sentence that ends with `?`. A sentence ends at `.`, `?` or `!` when a space follows or the reply ends there. But the dot of `Rs.` never ends a sentence.

All these words are written just as here, `lakh` never `Lakh`. Other numbers (a policy number, a year) are not claims.
