From clinic patient counts and fever rates, find the overall rate and each clinic's share of the fevers.

Clinic $i$ saw $w_i$ patients, a share $r_i$ with fever. The $w_i$ are counts and do **not** add to 1. One patient card is drawn, all equally likely. Find:

1. the **overall rate**: chance the card is of a fever patient;
2. each clinic's **share of the fevers**: chance the card is from clinic $i$, given fever.

**Write `fever_shares(patients, rates)`.** `patients` is a 1-D integer array of $w_i$; `rates` a 1-D float array of $r_i$ from 0 to 1.

**Return the overall rate and a 1-D float array of `n` shares, in clinic order.**

- A clinic may have 0 patients; its share is then 0, and at least one clinic has a patient.
- If **no** patient has fever, the rate is 0, and every share is `0.0`.

Do not change the inputs. $w_i r_i$ need not be whole (rates are rounded); use it as it is. The surrounding program reads the cases and prints the results.
