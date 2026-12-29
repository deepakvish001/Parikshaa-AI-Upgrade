For each review team size, choose for every payment one of three actions so that the total expected loss in rupees is smallest.

Payment $i$ has amount $a_i$ in rupees and fraud chance $r_i$ in **percent**. The expected losses are:

- **pass:** a fraud takes the whole amount: $\frac{r_i}{100} \cdot a_i$
- **block:** an honest customer is angry and costs `anger` rupees: $\left(1 - \frac{r_i}{100}\right) \cdot \text{anger}$
- **review:** a person looks for `fee` rupees and finds `share` percent of the frauds; the others go through: $\text{fee} + \frac{r_i}{100} \cdot \left(1 - \frac{\text{share}}{100}\right) \cdot a_i$

A team of size $b$ can review **at most** $b$ payments. Ties:

- if pass and block cost the same, pass;
- review only when it is **strictly** cheaper than both other actions;
- if two payments would save equally much by a review and only one can have it, the smaller index gets it.

All inputs are whole numbers, so every loss is a whole number of 1/10000 rupees and equal really means equal.

**Write `plan_for_teams(amount, risk, anger, fee, share, teams)`.** `amount` and `risk` have length `n`, `teams` has length `q`; the other three are single numbers. **Return four arrays** of length `q`, one entry per team size: the total expected loss in rupees, and how many payments are passed, blocked and reviewed. Do not change the inputs. One case can have 50,000 payments and 20,000 team sizes.
