Har order ki vaade wali delivery date nikaalo, sirf uski site ke working days ginkar.

Ek crane rental company itne working days ke andar delivery ka vaada karti hai. Uske page ne seedhe din gine, aur Dubai mein ek customer Sunday ko khaali site par intezaar karta raha.

**`promised_days(site, weekend, holidays, cutoff, orders)` likho.**

- `weekend`: dinon ke naam ki list, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`, `Sun` mein se.
- `holidays`: dicts `on` (`YYYY-MM-DD` mein) aur `site`. Holiday weekend par bhi pad sakti hai, aur list mein ek din do baar bhi ho sakta hai.
- `cutoff`: ek time, jaise `15:00`.
- `orders`: dicts `id`, `at` (jaise `2026-10-30 14:20`, site ki apni ghadi par) aur `days`.

Rules:

1. **Working day** na `weekend` mein hota hai, na yahan ki holiday. Holiday yahan tab lagti hai jab uska `site` yahi site ho ya `"all"`.
2. **Day 0** order ka din hai, agar wo working day hai aur order `cutoff` par ya usse pehle aaya. Warna wo agla working day hai.
3. Crane ka vaada us working day ka hai jo day 0 ke `days` working days baad aata hai. `days` 0 ho to wo day 0 hi hai.

**Vaade ki dates `YYYY-MM-DD` mein return karo, `orders` ke kram mein.**
