Frozen food bechne wali ek company driver ko har baar darwaza khulne ke thode paise deti hai, har stop ka ek. 40 stop wale ek driver ko 61 baar ke paise mil gaye. Truck ka box har khulne ka message bhejta hai, aur network se jawab na mile to wahi message dobara bhejta hai. Hamara counter depot ke ek chhote device par chalta hai jo memory bharte hi restart ho jaata hai, isliye wo har ID hamesha yaad nahi rakh sakta.

**Class `Openings` likho.** `Openings(keep)` khaali shuru hota hai. `take(at, made, id)` har message ke aane par call hota hai: `at` abhi ka time hai, `made` wo time jab darwaza khula (dono minutes mein, `made ≤ at`), `id` message ka apna text. Dobara aaye message ka `id` bhi same hota hai aur `made` bhi. Rules isi kram mein dekho aur ek shabd return karo:

1. `"old"` agar message bane `keep` minute se **zyada** ho gaye (`made < at - keep`). Wo na ginta hai, na yaad rakha jaata hai; use koi insaan dekhta hai.
2. `"repeat"` agar wo pehle gina ja chuka hai.
3. `"counted"` baaki har haal mein.

IDs ko **`self.seen`** mein rakho, `id` se `made` ka dict. `take` ke return hote waqt `self.seen` mein har wo gini hui ID ho jo isi `at` par dobara aane par `"old"` nahi hoti, aur **koi doosri nahi**.

Calls `at` ke kram mein aati hain, par `made` ke kram mein nahi. Class ke aas paas ka program tumhare shabd aur har call ke baad `self.seen` ka size print karta hai.
