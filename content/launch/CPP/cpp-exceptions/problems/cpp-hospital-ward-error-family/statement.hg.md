Exception classes ka ek parivaar aur function `admit` likho, jo patient ko ek bed aur kuch blood units deta hai, aur na de paaye to throw karta hai.

Ward `w` mein free `beds`, aam `blood` units aur `rare` blood units hain.

Classes:
- `WardError`, `runtime_error` se derived, message se banta hai.
- `NoBed`, ek `WardError` (constructor mein koi argument nahi).
- `NoBlood`, ek `WardError` jo `int` se banta hai; uska method `missing()` wahi number return karta hai.
- `RareBlood`, `NoBlood` ki ek khaas kism, ye bhi kam pade units ke number se banta hai.

`void admit(Ward& w, int units, bool rare)` is order mein check karta hai:
1. `units` 0 ya kam ho to `WardError("bad request")` throw karo;
2. koi free bed na ho to `NoBed` throw karo;
3. ek bed lo, phir chune hue blood stock se `units` lo. Stock kam ho to `units - stock` ke saath `RareBlood` (rare) ya `NoBlood` (aam) throw karo. Exception caller tak pahunchne se pehle **bed phir free ho jaana chahiye**, aur stock pehle jaisa rahe.

Baaki likha hua hai. Uske apne checks bhi `WardError` throw karte hain, wo har class ko apne message se pakadta hai aur har request ke baad stock print karta hai.
