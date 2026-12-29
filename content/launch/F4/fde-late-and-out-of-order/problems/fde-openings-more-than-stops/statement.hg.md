Har baar darwaza khulne ko ek baar gino, chahe message dobara aaye, aur bahut purani IDs bhool jao.

Frozen food company driver ko har baar darwaza khulne ke paise deti hai. 40 stop wale driver ko 61 baar ke paise mile, kyunki jawab na mile to truck ka box message dobara bhejta hai. Hamara counter chhota device hai aur har ID yaad nahi rakh sakta.

**Class `Openings` likho.** `Openings(keep)` khaali shuru hota hai. `take(at, made, id)` har message par call hota hai: `at` abhi ka time hai, `made` darwaza khulne ka time (dono minutes mein, `made ≤ at`), `id` message ka apna text. Dobara aaye message ka `id` aur `made` same hota hai.

**`take` ek shabd return karta hai.** Rules isi kram mein dekho:

1. `"old"` agar message bane `keep` minute se **zyada** ho gaye (`made < at - keep`). Use na gino, na yaad rakho.
2. `"repeat"` agar wo pehle gina ja chuka hai.
3. `"counted"` baaki har haal mein.

IDs ko **`self.seen`** mein rakho, `id` se `made` ka dict. `take` ke return hote waqt usme har wo gini hui ID ho jo isi `at` par dobara aane par `"old"` nahi hoti, aur **koi doosri nahi**.

Calls `at` ke kram mein aati hain, `made` ke nahi. Class ke aas paas ka program tumhare shabd aur har call ke baad `self.seen` ka size print karta hai.
