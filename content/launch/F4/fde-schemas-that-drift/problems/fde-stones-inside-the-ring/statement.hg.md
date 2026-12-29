Nested JSON records ko seedhe tables mein badlo: ek main table, aur har list ke liye ek child table.

Ek karkhana ab har ring JSON mein bhejta hai, jisme box object hai aur stones list. **Ek** stone wali ring mein wo list nahi, object hai. Jewellery company ki reports sirf tables padhti hain.

**`to_tables(name, records)` likho.** `name` main table ka naam hai. Har record ek object hai jisme text `id` hai.

- **Record** main table ki ek row hai: `_id` uska `id` hai, `_parent` `null` hai.
- **Object ke andar object** usi row mein columns jodta hai, point se jude hue, chahe jitna gehra ho: `box` mein `length` se `box.length`.
- **List** se child table banta hai, naam table aur field se: `rings.stones`, `rings.box.tags`, `rings.stones.papers`. Har item ek row hai. `_parent` us row ka `_id` hai jiska wo hissa hai; `_id` hai wahi `_parent`, ek `/` aur item ki jagah 1 se: `R-17/2`. Object ko record ki tarah lo. Seedha item (text, number, `true` ya `false`) column `value` mein jaata hai.
- **Ek jagah, ek tareeka.** Jagah matlab table aur usme field ka naam. **Kisi bhi** row mein wahan list ho, to wo sabke liye table hai: wahan ka object ya seedhi value ek item ki list hai.
- `null`, field ka na hona aur bina fields ka object, inse na column banta hai, na row, aisi jagah par bhi nahi. List ke items kabhi `null` nahi hote.

Table ki har row mein wo saare columns hain jo uski kisi row mein hain; jahan na ho wahan `null`. Rows records ke kram mein, phir lists ke kram mein.

**Ek dict return karo, table ke naam se rows ki list tak**, khaali tables ke bina.
