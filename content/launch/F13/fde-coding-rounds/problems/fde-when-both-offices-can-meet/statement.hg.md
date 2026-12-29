Architects ki ek practice ka ek office Pune mein hai aur ek naya Muscat mein. Dono offices calendar apni apni ghadi mein likhte hain, aur unke weekend alag hain. Do baar meeting tab shuru hui jab Muscat so raha tha. Ms. Shirin ko un saari windows ki list chahiye jinme **dono** offices free hain, abhi in do ke liye aur baad mein kisi bhi aur jodi ke liye.

**`common_windows(offices, first, last, need)` likho.** `offices` mein do dicts hain:

- `offset`: office ki ghadi UTC se kitni aage hai, jaise `"+05:30"`. `"-03:30"` matlab saadhe teen ghante **peeche**. In hafton mein ghadiyan nahi badaltin.
- `opens`, `closes`: local time jaise `"09:30"`, har working day par wahi; dono usi din ke.
- `off`: hafte ki chhuttiyan, jaise `["Fri", "Sat"]`; `holidays`: dates ki list.
- `busy`: entries jinme `from` aur `to` hain, local time jaise `"2026-03-12 14:00"`, aur `state`: `fixed`, `maybe` ya `cancelled`. Cancelled entry kisi ko busy nahi rakhti; `maybe` rakhti hai.

Busy entries kisi bhi order mein aati hain. Wo ek doosre par chadh sakti hain, ek doosre ke andar ho sakti hain, ya kai din chal sakti hain.

Office tab free hai jab wo khula ho aur koi entry use busy na rakhe. Har office ki **apni local dates** dekho, `first` se `last` tak, dono shaamil. Chhuttiyan aur holidays bhi local dates hain.

Wo windows return karo jinme dono bina ruke kam se kam `need` minute free hain, time ke order mein, har ek `[from, to]` ki tarah **UTC** mein, busy times jaisa hi likha. Poori window do, `need` minute ka tukda nahi.
