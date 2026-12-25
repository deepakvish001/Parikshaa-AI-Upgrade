Ek hospital ward mein free `beds`, aam `blood` ke units aur `rare` blood ke units hain. Patient admit karne mein ek bed aur do mein se ek type ke kuch blood units lagte hain.

**Ye exception classes aur ek function likho.**
- `WardError`, `runtime_error` se derived, message se banta hai.
- `NoBed`, ek `WardError` (constructor mein koi argument nahi).
- `NoBlood`, ek `WardError` jo `int` se banta hai; uska method `missing()` wahi number return karta hai.
- `RareBlood`, `NoBlood` ki ek khaas kism, ye bhi kam pade units ke number se banta hai.

`void admit(Ward& w, int units, bool rare)` is order mein check karta hai:
1. `units` 0 ya kam ho to `WardError("bad request")` throw karo;
2. koi free bed na ho to `NoBed` throw karo;
3. ek bed lo, phir chune hue blood stock se `units` lo. Stock kam ho to `units - stock` ke saath `RareBlood` (rare) ya `NoBlood` (aam) throw karo. Exception caller tak pahunchne se pehle **bed phir free ho jaana chahiye**, aur stock pehle jaisa rahe.

Aas paas ka program likha hua hai. Uske apne checks bhi `WardError` throw karte hain, aur wo har class ko apne message se pakadta hai. Har request ke baad wo stock print karta hai.
