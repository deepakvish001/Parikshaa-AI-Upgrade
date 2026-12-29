Pehle saat dinon se ek mahine ke model bill ka andaaza lagao, aur wo din batao jab bill budget paar karta hai.

Doubt helper ko live hue ek hafta hua hai, aur finance head yahi poochte hain. Bachche har din barabar kaam nahi karte: Sunday sabse busy din hai, aur school ki chhutti Sunday jaisi hoti hai.

**`forecast(start, spent, holidays, month, budget)` likho.**

- `start`: wo date jab helper live hua, jaise `"2027-01-04"`.
- `spent`: paise mein saat amounts, `start` aur uske baad ke chhe dinon ke.
- `holidays`: dates ki list.
- `month`: jaise `"2027-02"`, `start` ka mahina ya uske baad ka.

`month` ke har din ko us pehle rule se amount milta hai jo us par lage:

1. `start` se pehle: 0, tab kuch chal nahi raha tha;
2. un saat dinon mein se ek: `spent` se uska asli amount;
3. Sunday ya holiday: `spent` wale Sunday ka amount;
4. baaki koi bhi din: `spent` mein **usi weekday** ka amount.

Rule 4 mein `spent` wala din khud holiday ho sakta hai, Sunday nahi. Tab uska amount normal din ke baare mein kuch nahi batata. Us weekday ke liye `spent` ke normal dinon (na Sunday, na holiday) ka average lo, sabse paas ke paise tak, aadha upar jaata hai.

**Dict return karo** jisme `bill` ho, poore mahine ka jod, aur `over_on`, wo pehli date jab mahine ka chalta total `budget` se **zyada** ho, ya `None`.
