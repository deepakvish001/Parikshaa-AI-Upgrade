`morning_list` ko theek karo: wo aaj ke orders customer ke naam aur phone number ke saath dikhata hai, par use kam calls karni hain.

**Customer ne kya dekha.** "June mein list turant aa jaati thi. Ab usme 400 orders hain aur uske aane tak main do cup chai pee leta hoon. List sahi hai, bas dheemi hai." Naam aur number ek purane system mein hain, customer desk. Uski ek call ek third second leti hai, chahe kitna bhi poochho.

**`morning_list(orders, desk, most)` ko** har order ke liye ek row **return karni chahiye**, usi kram mein: `no`, `name` aur `phone` wala dict.

- Order mein `no` aur `customer` hai, yaani customer ka id. Counter ki bikri mein `customer` `None` hai: uska `name` `"counter sale"` hai aur `phone` `None`.
- `desk.customers(ids)` ek call hai. Ye **1 se `most`** tak ids ki list leta hai aur `id`, `name` aur `phone` wale dicts deta hai, **`id` ke kram mein**, chahe tumne kisi bhi kram mein poochha ho. Jo id desk nahi jaanta wo jawab mein nahi hota.
- Jis order ka customer desk nahi jaanta wo bhi list mein rehta hai, `name` `"not found"` aur `phone` `None` ke saath.
- **Limit:** agar orders mein `d` alag customers hain, to zyada se zyada `d / most` calls karo, upar ki taraf round karke. Poochhne ke liye koi customer na ho to koi call mat karo.

Aas paas ka program desk banta hai aur calls ginta hai. Koi niyam toote to wo `stopped` aur wajah print karta hai.
