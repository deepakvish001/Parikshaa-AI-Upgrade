Ek sheher ke smart meters din bhar apni readings naye system mein bhejte hain. Uske saath saath tumhara job purana archive usi table mein copy karta hai. Doosre din call centre kehta hai: "Jo meters aaj subah humne theek hote dekhe, wo phir purana number dikha rahe hain."

Teen programs ek hi waqt table mein likhte hain: `"live"` (smart meters aur desk ke sudhaar), `"estimate"` (jo reading nahi aayi uska andaaza) aur tumhara `"archive"`. Board ka niyam: **`live` row ko archive kabhi nahi badalta.** Jo row nahi hai wo archive se bharti hai, aur `estimate` ya purani `archive` row ki jagah archive ki reading aati hai.

**`fill(archive, table)` likho.** `archive` dicts ki list hai jinmein `meter`, `day` aur `kwh` hain, har meter aur din ek hi baar. `table` ke do methods hain:

- `table.get(meter, day)` `None` lautata hai jab aisi row nahi hai, warna dict jismein `kwh`, `by` (kisne likhi) aur `rev` hai, ek number jo us row ke har write par badhta hai, 1 se shuru.
- `table.put(meter, day, kwh, rev)` row ko `"archive"` ke naam se likhta hai aur `True` lautata hai, par sirf tab jab row ka `rev` ab bhi wahi ho jo tum dete ho; "row hai hi nahi" ke liye `0` do. Warna wo kuch nahi likhta aur `False` lautata hai.

Baaki programs **tumhare `get` aur `put` ke beech** likh sakte hain, ek se zyada baar bhi. Archive ki har row ko ek baar dekho, aur dobara sirf tab jab `put` mana ho jaaye: phir naya faisla karo.

Archive ko kram se chalao. Un `[meter, day]` ki list return karo jinhe tumne `live` hone ki wajah se chhod diya.
