**`new_changes(source, state)` likho**: pichhli sync run ke baad badle hue lots return karo, har change theek ek baar, aur nayi state.

Cold storage change ka time sirf **minute** tak likhta hai, isliye ek truck ke tees lots sab par `2026-12-29 14:05` hai. Mandi portal wali sync aksar usi minute ke beech mein chalti hai, aur kuch lots kabhi nahi pahunchte.

Function har run mein ek baar call hota hai.

- `source.changed_from(minute)` wo har lot lautata hai jiska aakhri change **is minute mein ya iske baad** hua, bina kisi kram ke. Har row mein `lot`, `bags` aur `changed_at` hai. Lot wahan ek hi baar hota hai, apne aakhri change ke saath.
- `state` wahi nayi state hai jo tumne pichhli run mein lautayi, shuru mein `{"at": "", "sent": []}`. Khaali text har minute se pehle aata hai. Runs ke beech state JSON mein save hoti hai.

**Do cheezein return karo**: abhi bhejne wali rows, kisi bhi kram mein, aur nayi state:

- `at`: ab tak bheji gayi saari rows ka sabse baad wala `changed_at`, is run mein ya pehle;
- `sent`: un saare lots ke number jo **theek** isi `changed_at` ke saath bheje gaye, is run mein ya pehle, aur koi nahi. State chhoti rehni chahiye.

Na koi change khoye, na koi do baar jaaye. Is par bharosa kar sakte ho:

- Storage ek hi lot ka ek hi minute mein doosra change nahi leta.
- Jo minute beet chuka wo use kabhi nahi likhta. Isliye run ke baad `at` wale minute ki rows ab bhi aa sakti hain, par usse pehle ke minute ki nahi.
- Minutes ek hi roop ke texts hain, isliye `<` unhe sahi milata hai.
