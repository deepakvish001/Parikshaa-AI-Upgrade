Godown me stock ke badlaav ka ek **section** load karo. Koi bhi row galat ho to **poora section refuse** hota hai aur stock jaisa tha waisa rehta hai. Section ya to `csv` hota hai, rows jaise `diya,40`, ya `kv`, rows jaise `item=diya;qty=-5`. Negative quantity saamaan bahar nikaalti hai.

**Class `RowError(Exception)` attributes `line` aur `reason` ke saath, aur function `load_section(kind, rows, stock, tally)` likho.** `rows` pairs `(line_number, text)` ki list hai, `stock` item se quantity ka dict. Rows ko pehli se check karo. Sab theek hon to `stock` me jodo aur rows ki ginti return karo. Pehli galat row par `RowError(line_number, reason)` raise karo aur `stock` ko mat badlo. Reasons, check hone ke order me:

- `csv` row: `,` par todo. Bilkul 2 fields nahi: `fields`. Fields item aur qty hain.
- `kv` row: `;` par todo. Kisi part me bilkul ek `=` nahi: `pair`, wajah `ValueError` (pehle saare parts check karo). Phir koi key dohraye ya keys bilkul `item` aur `qty` na hon: `keys`.
- Khaali item: `item`. qty ko `int()` na le: `qty`, wajah `ValueError`.
- Is section ki pehle wali rows ginkar item ki quantity 0 se neeche jaaye: `stock`.

Har field, key aur value ke aas paas ke spaces hatao. Sirf `pair` aur `qty` ki wajah (`__cause__`) hoti hai; baaki ki nahi.

`tally` ek dict hai jisme keys `ok`, `failed` aur `rows` hain. **Call chahe jaise bhi khatam ho**, `ok` ya `failed` me 1 jodo, aur `rows` me dekhi gayi rows ki ginti jodo (galat wali bhi).
