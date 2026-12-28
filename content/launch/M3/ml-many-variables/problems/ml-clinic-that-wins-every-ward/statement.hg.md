Clinics A aur B dono monsoon fever ka ilaaj karti hain. `g` wards mein se har ek ke liye hum jaante hain ki har clinic ne kitne patients **dekhe** aur unmein se kitne ek hafte mein **theek** hue. Akhbaar sirf overall rates compare karta hai. Doctors kehte hain ye sahi nahi: ho sakta hai ek clinic ke paas mushkil cases hi zyada aate hon.

Do comparisons nikalo.

1. Clinic ka **overall rate**: har ward milakar uske saare theek hue patients divided by uske saare patients.
2. **Common mix par rate.** Sirf **shared wards** lo, jahan dono clinics ne kam se kam ek patient dekha. Maano $s_w$ un patients ki ginti hai jo A aur B ne milkar shared ward $w$ mein dekhe, aur $r_w$ us ward mein clinic ka apna rate hai (theek divided by dekhe). Tab

$$\text{mix rate} = \frac{\sum_{w} s_w \cdot r_w}{\sum_{w} s_w}$$

Dono sums shared wards par chalte hain. Dono clinics ko wahi $s_w$ milte hain. Agar koi shared ward nahi hai, to dono mix rates `0` hain.

3. **Flip:** `1` agar overall rate se ek clinic behtar ho aur mix rate se **doosri**, warna `0`. Jin do rates ka farq zyada se zyada $10^{-9}$ ho wo barabar hain: tab koi clinic behtar nahi, aur flip `0` hai.

**`compare_clinics(seen_a, well_a, seen_b, well_b)` likho.** Har ek 1-D integer array hai, har ward ki ek value. Paanch values return karo: A ka overall rate, B ka overall rate, A ka mix rate, B ka mix rate, flip. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
