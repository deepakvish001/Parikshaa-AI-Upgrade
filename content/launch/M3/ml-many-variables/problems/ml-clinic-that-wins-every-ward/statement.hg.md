Do clinics ko overall aur ward-mix adjusted recovery rates se compare karo, aur flip pakdo.

`g` wards me har ek ke liye pata hai har clinic ne kitne patients **dekhe** aur kitne **theek** hue.

1. **Overall rate:** saare theek bata saare dekhe.
2. **Mix rate:** sirf **shared wards** (dono ne kam se kam ek dekha). $s_w$ A aur B ka total wahan, $r_w$ clinic ka apna rate:

$$\text{mix rate} = \frac{\sum_{w} s_w \cdot r_w}{\sum_{w} s_w}$$

Dono ke liye same $s_w$. Koi shared ward na ho to dono mix rates `0`.

3. **Flip:** `1` agar overall me ek clinic behtar aur mix rate me **doosri**, warna `0`. $10^{-9}$ tak farak wale rates barabar: tab koi behtar nahi aur flip `0`.

**`compare_clinics(seen_a, well_a, seen_b, well_b)` likho.** Har ek 1-D integer array, har ward ki ek value.

**Paanch values return karo:** overall A, overall B, mix A, mix B, flip. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
