Find every amount and every time in a chat reply that the facts of the case do not back.

A health insurance company's chat promised a widow `Rs. 5,00,000`, far more than her cover. Now every reply is checked first.

**Write `unbacked(reply, facts)`.** `facts` has two lists of what may be named: `rupees`, the amounts, and `hours`, the times. The claims in a reply are:

- **Amount**: `Rs`, `Rs.` or `₹`, perhaps one space, then a number. Ignore commas in the number. After one space there may be `lakh` or `lakhs` (100,000) or `crore` or `crores` (10,000,000). Only then may the number have decimals: `Rs 2.5 lakh` is 250,000. Return `{"rupees": 250000}`, always whole rupees.
- **Time**: a whole number, one space, then `hour`, `hours`, `day`, `days`, `week` or `weeks`. A day has 24 hours, a week 7 days. Return `{"hours": 48}`.

Rules:

1. A claim is backed only if exactly the same value stands in its list in `facts`.
2. **Questions promise nothing.** Leave out every sentence that ends with `?`. A sentence ends at `.`, `?` or `!` when a space follows or the reply ends there. But the dot of `Rs.` never ends a sentence.
3. The words are written just as here, `lakh` never `Lakh`. Other numbers (a policy number, a year) are not claims.

**Return the list of claims that are not backed**, in the order in which they stand in the reply. A claim that stands there twice is returned twice.
