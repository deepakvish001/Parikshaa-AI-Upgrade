**`fill(archive, table)` likho**: meter readings ka purana archive us table mein copy karo jismein baaki programs bhi usi waqt likhte hain, aur **`live` row ko kabhi mat badlo**.

Ek sheher ka call centre kehta hai: jo readings aaj subah theek hui thin, wo phir purana number dikha rahi hain.

Har row `"live"` (smart meters aur desk ke sudhaar), `"estimate"` (na aayi reading ka andaaza) ya tumhare `"archive"` ne likhi hai. Jo row nahi hai wo archive se bharti hai. `estimate` ya purani `archive` row badal jaati hai. `live` row ko mat chhedo.

`archive` dicts ki list hai jinmein `meter`, `day` aur `kwh` hain, har meter aur din ek hi baar. `table` ke do methods hain:

- `table.get(meter, day)` `None` lautata hai jab aisi row nahi hai, warna dict jismein `kwh`, `by` (kisne likhi) aur `rev` hai, ek number jo 1 se shuru hokar us row ke har write par badhta hai.
- `table.put(meter, day, kwh, rev)` row ko `"archive"` ke naam se likhta hai aur `True` lautata hai, par sirf tab jab row ka `rev` ab bhi yahi ho (`0`: row hai hi nahi). Warna wo kuch nahi likhta aur `False` lautata hai.

Baaki programs **tumhare `get` aur `put` ke beech** likh sakte hain, ek se zyada baar bhi. Har row ko ek baar dekho, aur dobara sirf tab jab `put` mana ho jaaye: phir naya faisla karo.

Archive ko kram se chalao. **Un `[meter, day]` ki list return karo jinhe tumne chhod diya** kyunki row `live` thi.
