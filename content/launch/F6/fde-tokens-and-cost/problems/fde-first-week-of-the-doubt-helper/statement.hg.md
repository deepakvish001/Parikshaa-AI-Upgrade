Doubt helper ko live hue saat din hue hain. Finance head tumhe saat din ke kharche bhejte hain: "Is mahine model kitne ka padega, aur agle mahine? Aur budget kis din paar hoga?" Bachche har din barabar kaam nahi karte: Sunday sabse busy din hai, aur school ki chhutti par wo Sunday jaisa hi karte hain.

**`forecast(start, spent, holidays, month, budget)` likho.** `start` wo date hai jab helper live hua, jaise `"2027-01-04"`. `spent` mein paise mein saat amounts hain, `start` aur uske baad ke chhe dinon ke. `holidays` dates ki list hai. `month` `"2027-02"` jaisa hai: `start` ka mahina ya uske baad ka.

`month` ke har din ko us pehle rule se amount milta hai jo us par lage:

1. `start` se pehle: 0, tab kuch chal hi nahi raha tha;
2. un saat dinon mein se ek: `spent` se uska asli amount;
3. Sunday ya holiday: `spent` wale Sunday ka amount;
4. baaki koi bhi din: `spent` mein **usi weekday** ka amount.

Rule 4 mein ek gadbad hai. Agar un saat dinon mein se koi din khud holiday tha, aur Sunday nahi tha, to uska amount normal din ke baare mein kuch nahi batata. Us weekday ke liye `spent` ke normal dinon (na Sunday, na holiday) ka average lo, sabse paas ke paise tak, aadha upar jaata hai.

Ek dict return karo jisme `bill` ho, poore mahine ka jod, aur `over_on`, wo pehli date jab mahine ka chalta total `budget` se **zyada** ho, ya `None`.
