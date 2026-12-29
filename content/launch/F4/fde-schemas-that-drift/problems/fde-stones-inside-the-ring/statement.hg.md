Pichhle hafte tak ek karkhana har ring ke liye ek seedhi row bhejta tha. Ab uske paas naya software hai aur wo JSON bhejta hai: box ring ke andar ek object hai, aur stones ring ke andar ek list, aur har stone ke andar bhi shayad apni ek list. Upar se, jis ring mein **ek** hi stone hai, usme wo stone list nahi, seedha object hai. Jewellery company ki reports sirf tables padhti hain.

**`to_tables(name, records)` likho.** `name` main table ka naam hai. Har record ek object hai jisme text `id` hai. Ek dict return karo, table ke naam se rows ki list tak.

- Har record main table ki ek row hai. Uski key `_id` record ka `id` hai, aur `_parent` `null` hai.
- **Object ke andar object** se table nahi banta. Uske fields usi row ke columns bante hain, point se jude hue: `box` mein `length` ho to column `box.length`, chahe jitna gehra ho.
- **List** se child table banta hai, jiska naam table aur field se banta hai: `rings.stones`, `rings.box.tags`, `rings.stones.papers`. Har item ek row hai. Uska `_parent` us row ka `_id` hai jiska wo hissa hai, aur uska `_id` hai wahi `_parent`, ek `/`, aur item ki apni list mein jagah 1 se: `R-17/2`. Jo item object hai use record ki tarah lo; seedha item (text, number, `true` ya `false`) column `value` mein jaata hai.
- **Ek jagah, ek hi tareeka.** Jagah matlab table aur usme field ka naam. Agar kisi jagah par **kisi bhi** row mein list hai, to wo sabke liye table hai: wahan ka object ya seedhi value ek item ki list maani jaati hai.
- `null`, field ka na hona aur bina fields ka object, ye kuch bhi nahi hain: na column, na row. List ke items kabhi `null` nahi hote.

Ek table ki saari rows ke columns ek jaise hain: har wo column jo uski kisi row mein hai. Jis row mein na ho wahan `null` rakho. Rows records ke kram mein hain, aur ek record ke andar lists ke kram mein. Bina rows ka table chhod do.
