Shaadi ke card chhaapne wali ek dukaan orders hamare system mein rakhti hai aur customers ek purane system mein, jise customer desk kehte hain. Har subah counter par Irfan aaj ke orders ki list kholta hai, jisme har order ke saath naam aur phone number hota hai.

**Customer ne kya dekha.** "June mein list turant aa jaati thi. Ab season mein usme 400 orders hain aur uske aane tak main do cup chai pee leta hoon. List sahi hai, bas dheemi hai." Customer desk ki ek call ek third second leti hai, chahe usme kitna bhi poochho.

**`morning_list(orders, desk, most)` ko** har order ke liye ek row lautani **chahiye**, usi kram mein: `no`, `name` aur `phone` wala dict.

- Order mein `no` aur `customer` hai, yaani customer ka id. Counter ki seedhi bikri mein `customer` `None` hai: uska `name` `"counter sale"` hai aur `phone` `None`.
- `desk.customers(ids)` ek call hai. Ye **1 se `most`** tak ids ki list leta hai aur `id`, `name` aur `phone` wale dicts ki list deta hai, **`id` ke kram mein**, chahe tumne kisi bhi kram mein poochha ho. Jo id desk nahi jaanta wo jawab mein hota hi nahi.
- Jis order ka customer desk nahi jaanta wo bhi list mein rehta hai: uska `name` `"not found"` hai, `phone` `None`.
- **Limit:** agar orders mein `d` alag customers hain, to zyada se zyada `d / most` calls karo, upar ki taraf round karke. Poochhne ke liye koi customer na ho to koi call mat karo.

Program chalta hai, aur uski rows sahi hain. **`morning_list` ko theek karo taaki wo limit mein rahe.** Uske aas paas ka program desk banta hai aur calls ginta hai. Desk ka koi niyam toote to wo list ki jagah `stopped` aur wajah print karta hai.
