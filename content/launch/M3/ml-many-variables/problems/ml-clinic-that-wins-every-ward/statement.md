Clinics A and B both treat monsoon fever. For each of `g` wards we know how many patients each clinic **saw** and how many of them got **well** within a week. A newspaper compares only the overall rates. The doctors say this is not fair: one clinic may simply get more of the hard cases.

Compute two comparisons.

1. **Overall rate** of a clinic: all its well patients divided by all its patients, over every ward.
2. **Rate on the common mix.** Use only the **shared wards**, where both clinics saw at least one patient. Let $s_w$ be the number of patients that A and B together saw in shared ward $w$, and $r_w$ the clinic's own rate in that ward (well divided by seen). Then

$$\text{mix rate} = \frac{\sum_{w} s_w \cdot r_w}{\sum_{w} s_w}$$

Both sums run over the shared wards. Both clinics are judged with the same $s_w$. If there is no shared ward, both mix rates are `0`.

3. **Flip:** `1` if one clinic is better by the overall rate and the **other** one is better by the mix rate, else `0`. Two rates that differ by at most $10^{-9}$ are equal: then no clinic is better, and the flip is `0`.

**Write `compare_clinics(seen_a, well_a, seen_b, well_b)`.** Each is a 1-D integer array with one value a ward. Return five values: overall rate of A, overall rate of B, mix rate of A, mix rate of B, flip. Do not change the inputs.

The program around your function reads the cases and prints the results.
