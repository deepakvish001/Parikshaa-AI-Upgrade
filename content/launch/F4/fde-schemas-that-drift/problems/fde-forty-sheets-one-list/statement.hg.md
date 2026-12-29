Karkhane ki sheet ki ek row ko uski mapping ke hisaab se hamare record mein badlo.

Chaalees karkhane ek jewellery company ko sheets bhejte hain, sabki headings alag. Customer ka staff har ek ke liye ek mapping file rakhta hai.

**`apply_mapping(mapping, row)` likho.** `mapping` rules ki list hai, har rule ek dict jisme `to` (hamara field), `from` (unka column) aur `steps` hain. `row` ek dict hai, unke column se text tak. Har rule ke liye cell lo aur steps **kram se** karo:

- `"trim"`: dono siron ke spaces hatao.
- `"upper"`: saare letters bade karo.
- `{"swap": {...}}`: poora text is table ki key ho to uski value lo; warna text waisa hi rakho.
- `"grams"`: grams, point ke baad zyada se zyada 3 digits, ko poore milligrams banao.
- `"rupees"`: rupees, point ke baad zyada se zyada 2 digits, shayad commas ke saath, ko poore paise banao.

Field `null` hai agar row mein wo column nahi, ya text pehle step se pehle ya kisi step ke baad khaali ho. Tab baaki steps nahi hote. `grams` aur `rupees` hamesha aakhri hote hain aur unhe sahi number ya khaali text milta hai.

**Ek dict return karo:**

- `record`: har `to` apni value ke saath;
- `missing`: jo `from` columns row mein nahi, har ek ek baar, rules ke kram mein;
- `unused`: row ke jo columns kisi rule mein nahi, alphabetical kram mein.
