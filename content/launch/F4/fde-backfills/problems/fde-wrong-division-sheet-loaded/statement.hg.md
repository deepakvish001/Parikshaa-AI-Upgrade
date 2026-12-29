Somwaar ko bijli board ke ek clerk ne galat division ki sheet load kar di. Mangalwaar ko sahi sheets bhi aa gayin, aur kuch meters haath se theek kiye gaye. Budhwaar ko kisi ka dhyaan gaya aur poocha: "Kya tum Somwaar ka load nikaal sakte ho, sirf wahi?"

Har load ki ek batch ID hai, aur program ne saare writes ka log rakha hai, jis kram mein wo hue. Ek entry dict hai:

- `batch`: kis load ne likha, jaise `"B-31"`, ya `"hand"`;
- `meter` aur `day`: readings table ki kaunsi row;
- `old`: is write se theek pehle ki reading, ya `None` agar aisi row thi hi nahi;
- `new`: uske baad ki reading, ya `None` agar is write ne row hata di.

Ek batch ek hi row ko kai baar likh sakta hai.

**`undo(log, bad)` likho.** `bad` un batch IDs ki list hai jo ek saath nikaalne hain. Uske baad table aisi dikhni chahiye **jaise bure batches kabhi chale hi nahi aur baaki sab chale**: jo value kisi achhe batch ne aakhir mein likhi wo rahegi; warna row wahan lautegi jahan wo bure batches ke chhoone se pehle thi.

Har us row ko dekho jise kisi bure batch ne likha, aur use apne return kiye dict ki teen lists mein se ek mein daalo:

- `"put"`: `[meter, day, reading]` jab row ko doosri reading milni hai, ya use wapas aana hai;
- `"remove"`: `[meter, day]` jab row ko jaana hai;
- `"leave"`: `[meter, day]` jab wo pehle se waisi hai jaisi honi chahiye.

Lists ke andar ka kram maayne nahi rakhta; program unhe sort karta hai.
