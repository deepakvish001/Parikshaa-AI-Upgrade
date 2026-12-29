Ek crane rental company vaada karti hai: "Itne working days ke andar delivery." Tumhare page ne seedhe din gine, aur Dubai mein ek customer Sunday ko khaali site par intezaar karta raha. Office tumhe wahi bhejta hai jo wo khud use karta hai: site ka weekend, teeno deshon ki ek hi holiday list, aur wo time jab tak order usi din ka maana jaata hai.

- **Working day** wo din hai jo na site ke `weekend` mein hai aur na wahan ki holiday. Holiday is site par tab lagti hai jab uska `site` yahi site ho ya `"all"`.
- **Day 0** order ka din hai, agar wo working day hai aur order `cutoff` par ya usse pehle aaya. Warna day 0 agla working day hai.
- Crane ka vaada us working day ka hai jo day 0 ke `days` working days baad aata hai. `days` 0 ho to wo day 0 hi hai.

**`promised_days(site, weekend, holidays, cutoff, orders)` likho.**

- `weekend` dinon ke naam ki list hai, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`, `Sun` mein se.
- Har holiday ek dict hai: `on` (`YYYY-MM-DD` mein) aur `site`. Wo weekend par bhi pad sakti hai, aur list mein ek din do baar bhi ho sakta hai.
- `cutoff` ek time hai, jaise `15:00`.
- Har order ek dict hai: `id`, `at` (jaise `2026-10-30 14:20`, site ki apni ghadi par) aur `days`.

Vaade ki dates `YYYY-MM-DD` mein return karo, `orders` ke kram mein.
