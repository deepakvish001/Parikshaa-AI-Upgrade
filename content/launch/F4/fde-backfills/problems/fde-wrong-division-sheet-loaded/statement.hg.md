**`undo(log, bad)` likho**: saare writes ke log se nikaalo ki bure batches ko, aur sirf unhe, table se kaise hataya jaaye.

Ek bijli board ke clerk ne galat division ki sheet load kar di. Tab se sahi sheets aayi hain, aur kuch meters haath se theek kiye gaye hain.

`bad` batch IDs ki list hai. `log` mein saare writes hain, jis kram mein wo hue, har ek dict:

- `batch`: kis load ne likha, jaise `"B-31"`, ya `"hand"`;
- `meter` aur `day`: readings table ki kaunsi row;
- `old`: is write se theek pehle ki reading, ya `None` agar aisi row thi hi nahi;
- `new`: uske baad ki reading, ya `None` agar is write ne row hata di.

Ek batch ek hi row ko kai baar likh sakta hai.

Uske baad table aisi dikhni chahiye **jaise bure batches kabhi chale hi nahi aur baaki sab chale**: jo value kisi achhe batch ne aakhir mein likhi wo rahegi; warna row wahan lautegi jahan wo bure batches ke chhoone se pehle thi.

**Teen lists wala dict return karo**, andar ka kram koi bhi. Har row jise kisi bure batch ne likha, inmein se ek mein jaati hai:

- `"put"`: `[meter, day, reading]` jab row ko doosri reading milni hai, ya use wapas aana hai;
- `"remove"`: `[meter, day]` jab row ko jaana hai;
- `"leave"`: `[meter, day]` jab wo pehle se waisi hai jaisi honi chahiye.
