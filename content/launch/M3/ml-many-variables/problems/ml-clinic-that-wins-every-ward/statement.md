Compare two clinics by overall and by ward-mix-adjusted recovery rates, and flag a flip.

For each of `g` wards we know how many patients each clinic **saw** and got **well**.

1. **Overall rate:** all well over all seen.
2. **Mix rate:** use only **shared wards** (both saw at least one). $s_w$ is the total A and B saw there, $r_w$ the clinic's own rate:

$$\text{mix rate} = \frac{\sum_{w} s_w \cdot r_w}{\sum_{w} s_w}$$

Same $s_w$ for both. With no shared ward both mix rates are `0`.

3. **Flip:** `1` if one clinic is better overall and the **other** by mix rate, else `0`. Rates within $10^{-9}$ are equal: then nobody is better and flip is `0`.

**Write `compare_clinics(seen_a, well_a, seen_b, well_b)`.** Each is a 1-D integer array, one value per ward.

**Return five values:** overall A, overall B, mix A, mix B, flip. Do not change the inputs. The surrounding program reads the cases and prints the results.
