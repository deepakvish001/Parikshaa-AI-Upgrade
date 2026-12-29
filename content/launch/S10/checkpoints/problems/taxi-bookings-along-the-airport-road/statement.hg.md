Aisi bookings chuno jo ek ke baad ek ho sakein aur total fare sabse bada ho.

- `n` bookings hain. Booking `i`: minute `s_i` par kilometre mark `p_i` par pahuncho; passenger minute `e_i` par mark `q_i` par utarta hai aur `f_i` rupaye deta hai.
- Khaali taxi ko har kilometre 1 minute, kisi bhi taraf, aur kahin bhi wait kar sakti hai.
- To booking `i` ke baad `j` tabhi jab `s_j - e_i ≥ |p_j - q_i|`.
- Pehli booking koi bhi. Booking poori hoti hai ya bilkul nahi.

**Sabse bada total fare batao.**

Function `bestEarnings(rides)` likho (Python aur C me: `best_earnings`), jahan har ride `s, p, e, q, f` hai.
