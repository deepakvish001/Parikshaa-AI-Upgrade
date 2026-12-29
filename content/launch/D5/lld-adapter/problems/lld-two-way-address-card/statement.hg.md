**`TwoWayAddress` class likho**, jisse ek purana office aur ek naya office ek hi address card par kaam kar saken.

Do interfaces diye hue hain, aur tumhari class mein dono hain:

- `OldAddress`: `line1()`, `line2()` aur `setLines(line1, line2)`. Pehli line `house,street` hai. Doosri `TOWN-pin` hai, town capital letters mein.
- `NewAddress`: `house()`, `street()`, `town()` (small letters), `pin()` (poora number) aur `change(field, value)`.

Yaani `12-b,lake-road` aur `NEW-DELHI-110001` ka matlab hai house `12-b`, street `lake-road`, town `new-delhi`, pin `110001`. **Town mein `-` ho sakta hai**; pin wo hai jo aakhri wale ke baad aata hai. House aur street mein comma kabhi nahi hota.

`TwoWayAddress(card)` ko koi bhi `OldAddress` milta hai:

- Purane methods card ko aage bhej dete hain. Naye methods usi se padhte hain.
- `change(field, value)` ek field set karta hai, `house`, `street`, `town` ya `pin`, aur baaki teen waise hi chhodta hai. `value` text hai; town small letters mein aata hai. Wo true deta hai.
- `change` false deta hai aur card ko chhoota nahi jab field ka naam kuch aur ho, ya pin theek 6 digits ka na ho jiska pehla 1 se 9 tak hai.
- Maana hua `change` card ka `setLines` **theek ek baar** call karta hai, tab bhi jab value pehle jaisi hi ho.

Doosre log card par kabhi bhi seedha likh sakte hain. Dono taraf hamesha wahi dikhna chahiye jo card par **abhi** hai. Kisi `TwoWayAddress` ko card ki jagah ek `TwoWayAddress` bhi mil sakta hai.

Python mein method `set_lines` hai.
