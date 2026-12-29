Chaalees karkhane ek jewellery company ko product sheets bhejte hain, aur kisi do sheets ki headings ek jaisi nahi. Pehle engineer ne chaalees `if` likhe the. Tum uski jagah har karkhane ke liye ek **mapping** rakhte ho: ek chhoti file jo customer ka apna staff padh aur badal sake. Ab wo ek function likho jo aisi kisi bhi file par chale.

**`apply_mapping(mapping, row)` likho.** `mapping` rules ki list hai, har rule ek dict hai jisme `to` (hamara field), `from` (unka column) aur `steps` hain. `row` ek dict hai, unke column se cell tak, aur cell text hai. Har rule ke liye cell lo aur steps **likhe hue kram mein** karo:

- `"trim"`: dono siron ke spaces hatao.
- `"upper"`: saare letters bade karo.
- `{"swap": {...}}`: poora text is table ki key ho to uski value rakho; warna text waisa hi rehne do.
- `"grams"`: text grams mein hai, point ke baad zyada se zyada 3 digits; use poore milligrams bana do.
- `"rupees"`: text rupees mein hai, point ke baad zyada se zyada 2 digits, shayad commas ke saath; use poore paise bana do.

Agar text pehle step se pehle ya kisi bhi step ke baad khaali hai, to field `null` hai aur baaki steps nahi hote. Agar row mein wo column hai hi nahi, tab bhi field `null` hai.

Ek dict return karo jisme ho:

- `record`: har `to` apni value ke saath.
- `missing`: wo `from` columns jo row mein nahi hain, har ek ek baar, rules ke kram mein.
- `unused`: row ke wo columns jinka naam kisi rule mein nahi, alphabetical kram mein.

`grams` aur `rupees` hamesha aakhri step hote hain, aur unhe hamesha sahi number ya khaali text milta hai.
