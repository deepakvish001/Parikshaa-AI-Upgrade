24 ghante wali ghadi banao jo koi bhi values le, jaise `25` ghante, `-10` minute ya `600` minute, aur hamesha `00:00` se `23:59` tak ka asli time dikhaye.

**Class `Clock` likho**, jisme:

- `Clock(long long hours, long long minutes)`: aadhi raat ke `hours` ghante aur `minutes` minute baad ka time. Negative values time mein peeche jaati hain.
- `Clock later(long long minutes) const`: itne minute baad ki **nayi** clock. Ye clock nahi badalti.
- `int minutesUntil(const Clock& other) const`: is time se aage chalte hue `other` agli baar dikhne tak kitne minute lagte hain. `0` se `1439` tak.
- `string text() const`: time `HH:MM` mein, dono do digits ke.

Class ke aas paas ka program likha hua hai. Wo clocks ko `const` objects ki tarah use karta hai.
