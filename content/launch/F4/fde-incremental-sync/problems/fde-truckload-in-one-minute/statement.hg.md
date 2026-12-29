Jab cold storage par truck aata hai, to gate ki clerk Lakshmi uske saare lots ek saath likh deti hai, aur storage time sirf **minute** tak likhta hai: tees lots, sab par `2026-12-29 14:05`. Mandi portal wali sync kabhi bhi chal jaati hai, aksar usi minute ke beech mein. Vyapari kehte hain ki truck ke kuch lots dikhte hain aur kuch kabhi aate hi nahi.

**`new_changes(source, state)` likho.** Ye har run mein ek baar call hota hai.

- `source.changed_from(minute)` wo har lot lautata hai jiska aakhri change **is minute mein ya iske baad** hua, bina kisi kram ke. Har row mein `lot`, `bags` aur `changed_at` hai. Lot wahan ek hi baar hota hai, apne aakhri change ke saath.
- `state` wahi hai jo tumhare function ne pichhli run mein nayi state ke roop mein lautaya tha. Shuru mein `{"at": "", "sent": []}` hai; khaali text har minute se pehle aata hai.

Do cheezein return karo: abhi bhejne wali rows, kisi bhi kram mein, aur nayi state. State mein

- `at` ab tak bheji gayi saari rows ka sabse baad wala `changed_at` hai, is run mein ya pehle;
- `sent` mein un saare lots ke number hain jo **theek** isi `changed_at` ke saath bheje gaye, is run mein ya pehle. Aur koi nahi: state chhoti rehni chahiye.

Har change ek baar jaana chahiye: na koi khoye, na koi do baar jaaye. Is par bharosa kar sakte ho: storage ek hi lot ka ek hi minute mein doosra change nahi leta, aur jo minute beet chuka wo kabhi nahi likhta. Isliye run ke baad `at` wale minute ki rows ab bhi aa sakti hain, par usse pehle ke minute ki nahi.

Do runs ke beech state JSON mein save hoti hai. Minutes ek hi roop ke texts hain, isliye `<` unhe sahi milata hai.
