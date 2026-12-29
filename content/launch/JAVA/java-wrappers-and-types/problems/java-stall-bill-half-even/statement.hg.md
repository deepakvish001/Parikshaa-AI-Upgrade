**Method `static String bill(String price, String qty, int people)` likho** jo bill exact nikaale aur `people` sponsors mein baante.

Ek plate `price` rupaye ki hai, point ke baad theek do digits ke saath likhi. `qty` plates bikin, ye number 30 digits ka ho sakta hai.

Ek-ek space se alag teen values return karo:
- `total` = `price * qty`, bilkul exact
- `share` = `total / people`, 2 places tak rounded. Theek aadhe par value us padosi par jaati hai jiska aakhri digit even hai (`HALF_EVEN`)
- `left` = `total - share * people`, jo negative ho sakta hai

Har value point ke baad theek do digits ke saath likho, exponent form ke bina.
