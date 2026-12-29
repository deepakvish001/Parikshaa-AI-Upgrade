Wo saari windows dhoondho jinme do offices ek saath kam se kam `need` minute free hain. **`common_windows(offices, first, last, need)` likho.**

Ms. Shirin ki firm ke offices Pune aur Muscat me hain. Har office calendar apni ghadi me likhta hai, aur unke weekend alag hain. Baad me ye function doosri jodiyon ke liye bhi chalega.

**`offices`** me do dicts hain:

- `offset`: office ki ghadi UTC se kitni aage hai, jaise `"+05:30"`. `"-03:30"` matlab saadhe teen ghante **peeche**. In hafton me ghadiyan nahi badaltin.
- `opens`, `closes`: local time jaise `"09:30"`, har working day par wahi; dono usi din ke.
- `off`: hafte ki chhuttiyan, jaise `["Fri", "Sat"]`; `holidays`: dates ki list.
- `busy`: entries jinme `from` aur `to` hain, local time jaise `"2026-03-12 14:00"`, aur `state`: `fixed`, `maybe` ya `cancelled`.

**Rules**

1. Office tab free hai jab wo khula ho aur koi entry use busy na rakhe. Cancelled entry kisi ko busy nahi rakhti; `maybe` rakhti hai.
2. Busy entries kisi bhi order me aati hain. Wo ek doosre par chadh sakti hain, ek doosre ke andar ho sakti hain, ya kai din chal sakti hain.
3. Har office ki **apni local dates** dekho, `first` se `last` tak, dono shaamil. Chhuttiyan aur holidays bhi local dates hain.

**Wo windows return karo** jinme dono bina ruke kam se kam `need` minute free hain, time ke order me. Har ek `[from, to]` hai, **UTC** me, busy times jaisa hi likha. Poori window do, `need` minute ka tukda nahi.
